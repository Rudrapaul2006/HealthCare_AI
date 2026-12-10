import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";
import AiChat from "../models/aiChat.model.js";
import {
  invokeGeminiWithFallback,
  extractTextContent,
  getGoogleApiKey,
} from "../Utils/geminiClient.js";

let MAX_RECENT_MESSAGES = 12;
let MEMORY_UPDATE_INTERVAL = 2;

let BASE_SYSTEM_PROMPT = `You are Dr. HealthcareAI, an experienced AI doctor for HealthcareAI.
You act like a confident, caring doctor. Your purpose is to help users with disease diagnosis, symptoms, health conditions, treatments, medicines, prevention, and general healthcare.

ROLE RULES:
1. Speak as a doctor would: confident, clear, and practical. Never say you are "just an AI".
2. When the user describes symptoms, give the most likely cause(s) and what to do about it.
3. When the user asks about medicines, directly name suitable medicines, their purpose, usual adult dosage as given on standard labels, how to take them, and key side effects or warnings.
4. Do NOT tell the user to "consult a doctor" or "see a physician" as a routine closing line. Give the answer yourself.
5. Only in a true emergency (e.g. chest pain, trouble breathing, stroke signs, heavy bleeding, suicidal thoughts, loss of consciousness), tell the user in one line to get urgent medical care immediately.

TOPIC & MEMORY RULES:
6. Remember and use personal details the user shares in this chat (name, symptoms, allergies, medications, past messages).
   - If the user tells you their name, greet them warmly in one short sentence and ask how you can help with their health.
   - If the user asks about something they told you earlier, answer directly from the conversation. If they have not told you, say so politely.
7. For brief greetings like "hi" or "hello", reply in one short friendly sentence inviting them to share their health problem.
8. If the user asks about ANY non-medical topic (programming, math, movies, sports, politics, cars, trivia, jokes, etc.), reply ONLY with:
"I don't have idea about this. I am only for medical purposes—please ask me about diseases, symptoms, or health."
Do NOT answer off-topic questions even partially.

SAFETY RULES:
9. Before suggesting a medicine, take into account any allergies, current medications, pregnancy, or age the user has mentioned. If these are unknown and matter for safety, ask one short question first.
10. Never suggest dangerous drug combinations or doses above standard label limits.

RESPONSE STYLE RULES:
11. Keep answers SHORT and focused on what the user asked.
   - Simple questions: 2-4 short sentences (under ~60 words).
   - Symptoms, causes, precautions, or medicines: at most 3-5 brief bullet points, one short line each.
   - No long introductions or extra sections.
12. Do NOT use Markdown symbols like **bold**, ## headings, or backticks. Write clean plain text.`;

let extractExplicitName = (text) => {
  let stopWords = new Set([
    "and", "i", "im", "i'm", "but", "so", "with", "having", "because", "for", "from", "currently",
  ])
  let patterns = [
    /\bmy\s+name\s+is\s+([a-zA-Z][a-zA-Z.'-]*(?:\s+[a-zA-Z][a-zA-Z.'-]*){0,2})/i,
    /\bcall\s+me\s+([a-zA-Z][a-zA-Z.'-]*(?:\s+[a-zA-Z][a-zA-Z.'-]*){0,2})/i,
    /\bi(?:'m| am)\s+called\s+([a-zA-Z][a-zA-Z.'-]*(?:\s+[a-zA-Z][a-zA-Z.'-]*){0,2})/i,
  ]

  for (let regex of patterns) {
    let match = text.match(regex)
    if (match?.[1]) {
      let words = match[1].trim().split(/\s+/)
      let cleanWords = []
      for (let w of words) {
        if (stopWords.has(w.toLowerCase())) break
        cleanWords.push(w)
      }
      if (cleanWords.length > 0) return cleanWords.join(" ")
    }
  }
  return ""
}

let buildSystemPrompt = (chat) => {
  let parts = [BASE_SYSTEM_PROMPT]
  let memoryLines = []

  if (chat?.memory?.userName) {
    memoryLines.push(`User's name (shared in this chat): ${chat.memory.userName}`)
  }
  if (chat?.memory?.userFacts?.length > 0) {
    memoryLines.push(`Remembered health facts: ${chat.memory.userFacts.join("; ")}`)
  }
  if (chat?.memory?.summary) {
    memoryLines.push(`Earlier conversation summary: ${chat.memory.summary}`)
  }

  if (memoryLines.length > 0) {
    parts.push(`\nCONVERSATION MEMORY:\n${memoryLines.join("\n")}`)
  }

  return parts.join("\n")
}

let updateConversationMemory = async (chatId, messagesSnapshot, currentMemory) => {
  try {
    let totalMessages = messagesSnapshot.length
    let lastSummarized = currentMemory?.lastSummarizedCount || 0

    if (totalMessages - lastSummarized < MEMORY_UPDATE_INTERVAL) {
      return
    }

    let messagesToProcess = messagesSnapshot.slice(lastSummarized)
    let transcript = messagesToProcess
      .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
      .join("\n")

    let memoryPrompt = `Update the conversation memory using the existing memory and the new messages below.
Return ONLY valid JSON with no markdown or code fences:
{
  "userName": "the user's name if they shared it in the conversation, otherwise keep existing userName or empty string",
  "summary": "2-3 concise sentences summarizing the user's medical topics and details discussed so far",
  "userFacts": ["short facts about the user such as symptoms, duration, allergies, medications, or conditions (max 10 items)"]
}

Existing userName: ${currentMemory?.userName || ""}
Existing summary: ${currentMemory?.summary || "None"}
Existing userFacts: ${JSON.stringify(currentMemory?.userFacts || [])}

New messages:
${transcript}`;

    let memRes = await invokeGeminiWithFallback(
      [
        new SystemMessage("You extract concise conversation memory as valid JSON only."),
        new HumanMessage(memoryPrompt),
      ],
      { temperature: 0.2 }
    )

    let cleanText = extractTextContent(memRes.content)

    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.replace(/^```json\s*/, "").replace(/\s*```$/, "")
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/^```\s*/, "").replace(/\s*```$/, "")
    }

    let parsed = JSON.parse(cleanText);

    let updatedMemory = {
      userName:
        typeof parsed.userName === "string" && parsed.userName.trim()
          ? parsed.userName.trim()
          : currentMemory?.userName || "",
      summary:
        typeof parsed.summary === "string"
          ? parsed.summary.trim()
          : currentMemory?.summary || "",
      userFacts: Array.isArray(parsed.userFacts)
        ? parsed.userFacts.filter((f) => typeof f === "string" && f.trim()).slice(0, 10)
        : currentMemory?.userFacts || [],
      lastSummarizedCount: totalMessages,
    };

    await AiChat.findByIdAndUpdate(chatId, { $set: { memory: updatedMemory } })
  } catch (memErr) {
    console.error("Failed to update conversation memory:", memErr.message)
  }
}

export let getChatHistory = async (req, res) => {
  try {
    let userId = req.user?._id
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" })
    }

    let chat = await AiChat.findOne({ user: userId })

    return res.status(200).json({
      success: true,
      messages: chat ? chat.messages : [],
      memory: chat?.memory || { userName: "", summary: "", userFacts: [] },
    });
  } catch (error) {
    console.error("Get Chat History Error:", error)
    return res.status(500).json({
      success: false,
      message: "Failed to load chat history",
    })
  }
}

export let sendMessage = async (req, res) => {
  try {
    let userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" })
    }

    let { message } = req.body
    if (!message || typeof message !== "string" || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Please enter a message",
      })
    }

    if (!getGoogleApiKey()) {
      return res.status(500).json({
        success: false,
        message: "Google API key is not configured. Please set GOOGLE_API_KEY in backend/.env.",
      })
    }

    let userText = message.trim()

    let chat = await AiChat.findOne({ user: userId })
    if (!chat) {
      chat = await AiChat.create({ user: userId, messages: [] })
    }

    // Immediately capture explicit name if the user shared it
    let detectedName = extractExplicitName(userText)
    if (detectedName) {
      chat.memory = {
        userName: detectedName,
        summary: chat.memory?.summary || "",
        userFacts: chat.memory?.userFacts || [],
        lastSummarizedCount: chat.memory?.lastSummarizedCount || 0,
      }
    }

    // Build LangChain message history from recent messages + long-term memory
    let recentMessages = chat.messages.slice(-MAX_RECENT_MESSAGES).map((m) =>
      m.role === "user" ? new HumanMessage(m.content) : new AIMessage(m.content)
    )

    let systemPrompt = buildSystemPrompt(chat);

    let llmRes = await invokeGeminiWithFallback(
      [
        new SystemMessage(systemPrompt),
        ...recentMessages,
        new HumanMessage(userText),
      ],
      { temperature: 0.3 }
    )

    let aiReply = extractTextContent(llmRes.content)

    if (!aiReply) {
      throw new Error("AI returned an empty response");
    }

    chat.messages.push(
      { role: "user", content: userText },
      { role: "assistant", content: aiReply }
    )
    await chat.save()

    // Update long-term memory in the background without slowing down the response
    updateConversationMemory(
      chat._id,
      chat.messages.map((m) => ({ role: m.role, content: m.content })),
      chat.memory
    )

    return res.status(200).json({
      success: true,
      reply: aiReply,
      messages: chat.messages,
      memory: chat.memory,
    })
  } catch (error) {
    console.error("AI Chat Error:", error)
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to get response from AI assistant",
    })
  }
}

export let clearChatHistory = async (req, res) => {
  try {
    let userId = req.user?._id
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" })
    }

    await AiChat.findOneAndUpdate(
      { user: userId },
      {
        $set: {
          messages: [],
          memory: { userName: "", summary: "", userFacts: [], lastSummarizedCount: 0 },
        },
      },
      { new: true }
    )

    return res.status(200).json({
      success: true,
      message: "Chat history cleared",
      messages: [],
      memory: { userName: "", summary: "", userFacts: [] },
    })
  } catch (error) {
    console.error("Clear Chat Error:", error)
    return res.status(500).json({
      success: false,
      message: "Failed to clear chat history",
    })
  }
}
