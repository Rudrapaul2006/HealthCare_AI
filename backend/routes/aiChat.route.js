import express from "express";
import { protectedApi } from "../Authentication/auth.js";
import {
  getChatHistory,
  sendMessage,
  clearChatHistory,
} from "../controllers/aiChat.controller.js";

let aiChatRouter = express.Router()

aiChatRouter.get("/history", protectedApi, getChatHistory)
aiChatRouter.post("/send", protectedApi, sendMessage)
aiChatRouter.delete("/clear", protectedApi, clearChatHistory)

export default aiChatRouter;
