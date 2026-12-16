import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env"), override: true });
import chalk from "chalk";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { connectDB } from "./Utils/DBConnection.js";
import userRouter from "./routes/user.route.js";
import diseaseRouter from "./routes/diseaseDiagnosis.route.js";
import aiChatRouter from "./routes/aiChat.route.js";

let app = express()
app.set("trust proxy", 1)

const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((url) => url.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const isAllowedOrigin = (origin) => {
  if (!origin) return true;
  const normalized = origin.replace(/\/+$/, "");
  if (allowedOrigins.includes(normalized)) return true;
  if (/^http:\/\/(localhost|127\.0\.0\.1):(5173|5174)$/i.test(normalized)) {
    return true;
  }
  if (/^https:\/\/healthcare-ai(-[a-z0-9-]+)?\.onrender\.com$/i.test(normalized)) {
    return true;
  }
  return false;
};

// Middlewares
app.use(
  cors({
    origin: (origin, callback) => {
      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
)

app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }))
app.use("/public", express.static("public"))

// Routes
app.use("/api/user", userRouter)
app.use("/api/disease", diseaseRouter)
app.use("/api/ai-chat", aiChatRouter)

// Checking route :
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DermaCare AI Server is running",
  })
})

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "DermaCare AI Server's health is good",
  })
})

// Starting server
app.listen(process.env.PORT || 5000, () => {
  connectDB()
  console.log(chalk.cyan("Server is running on port " + (process.env.PORT || 5000)))
})
