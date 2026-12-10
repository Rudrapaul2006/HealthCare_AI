import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MODEL_CANDIDATES = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-3.5-flash",
];

const modelCache = new Map();

export const getGoogleApiKeys = () => {
  let raw = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
  if (!raw) {
    dotenv.config({ path: path.join(__dirname, "../.env"), override: true });
    raw = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
  }
  if (!raw) return [];
  return raw
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
};

export const getGoogleApiKey = () => getGoogleApiKeys()[0] || null;

const getModelInstance = (modelName, temperature, apiKey) => {
  const cacheKey = `${modelName}:${temperature}:${apiKey}`;
  if (!modelCache.has(cacheKey)) {
    modelCache.set(
      cacheKey,
      new ChatGoogleGenerativeAI({
        model: modelName,
        temperature,
        apiKey,
      })
    );
  }
  return modelCache.get(cacheKey);
};

const isRetryableModelError = (error) => {
  const msg = (error?.message || "").toLowerCase();
  const status = error?.status || error?.statusCode;
  return (
    status === 429 ||
    status === 404 ||
    status === 503 ||
    msg.includes("429") ||
    msg.includes("too many requests") ||
    msg.includes("quota") ||
    msg.includes("resource_exhausted") ||
    msg.includes("404") ||
    msg.includes("not found") ||
    msg.includes("overloaded") ||
    msg.includes("unavailable")
  );
};

export const extractTextContent = (content) => {
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === "string" ? part : part?.text || ""))
      .join("")
      .trim();
  }
  return content ? JSON.stringify(content) : "";
};

/**
 * Invoke Gemini with automatic fallback across available models and API keys.
 */
export const invokeGeminiWithFallback = async (messages, { temperature = 0.2 } = {}) => {
  const apiKeys = getGoogleApiKeys();
  if (apiKeys.length === 0) {
    const err = new Error(
      "Google API key is not configured. Please set GOOGLE_API_KEY in backend/.env."
    );
    err.statusCode = 500;
    throw err;
  }

  let lastError = null;

  for (const apiKey of apiKeys) {
    for (const modelName of MODEL_CANDIDATES) {
      try {
        const llm = getModelInstance(modelName, temperature, apiKey);
        return await llm.invoke(messages);
      } catch (error) {
        lastError = error;
        if (isRetryableModelError(error)) {
          console.warn(`Gemini model ${modelName} failed (${error.message?.split("\n")[0]}), trying next...`);
          continue;
        }
        throw error;
      }
    }
  }

  const quotaErr = new Error(
    "AI service is temporarily busy or daily free-tier quota was reached. Please try again later."
  );
  quotaErr.statusCode = 429;
  quotaErr.cause = lastError;
  throw quotaErr;
};
