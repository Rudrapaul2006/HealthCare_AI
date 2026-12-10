import mongoose from "mongoose";

let messageSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

let aiChatSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    messages: [messageSchema],
    memory: {
      userName: {
        type: String,
        default: "",
        trim: true,
      },
      summary: {
        type: String,
        default: "",
      },
      userFacts: [
        {
          type: String,
          trim: true,
        },
      ],
      lastSummarizedCount: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true }
);

let AiChat = mongoose.model("AiChat", aiChatSchema);
export default AiChat;
