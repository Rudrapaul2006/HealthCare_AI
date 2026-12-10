import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Bot, Send, Trash2, User } from "lucide-react";

const SAMPLE_QUESTIONS = [
  "What are common causes of skin rashes?",
  "How can I relieve mild eczema symptoms?",
  "When should I see a doctor for a fever?",
];

const AiAssistant = () => {
  let [messages, setMessages] = useState([])
  let [input, setInput] = useState("")
  let [loading, setLoading] = useState(false)
  let [historyLoading, setHistoryLoading] = useState(true)

  let bottomRef = useRef(null)

  let chatEndpoint = import.meta.env.VITE_chat_endpoint || `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/ai-chat`;

  useEffect(() => {
    let fetchHistory = async () => {
      try {
        let res = await axios.get(`${chatEndpoint}/history`, {
          withCredentials: true,
        })
        if (res.data.success) {
          setMessages(res.data.messages || [])
        }
      } catch (error) {
        console.error("Failed to fetch chat history:", error)
      } finally {
        setHistoryLoading(false)
      }
    };

    fetchHistory()
  }, [chatEndpoint])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading]);

  let handleSend = async (customText) => {
    let text = (typeof customText === "string" ? customText : input).trim()
    if (!text || loading) return

    let optimisticUserMsg = {
      _id: `temp-${Date.now()}`,
      role: "user",
      content: text,
    }

    setMessages((prev) => [...prev, optimisticUserMsg])
    if (typeof customText !== "string") {
      setInput("")
    }
    setLoading(true)

    try {
      let res = await axios.post(
        `${chatEndpoint}/send`,
        { message: text },
        { withCredentials: true }
      );

      if (res.data.success) {
        setMessages(res.data.messages || [])
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send message")
      setMessages((prev) => prev.filter((m) => m._id !== optimisticUserMsg._id))
    } finally {
      setLoading(false)
    }
  };

  let handleClear = async () => {
    if (loading || messages.length === 0) return

    try {
      let res = await axios.delete(`${chatEndpoint}/clear`, {
        withCredentials: true,
      })
      if (res.data.success) {
        setMessages([])
        toast.success("Chat cleared")
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to clear chat")
    }
  }

  let handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend()
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto h-full min-h-0 flex flex-col bg-white rounded-lg sm:rounded-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="px-3 py-2.5 sm:px-5 sm:py-4 border-b border-slate-200 flex items-center justify-between gap-2 sm:gap-4 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-lg font-bold text-slate-900 truncate">
              AI Medical Assistant
            </h1>
            <p className="hidden sm:block text-xs text-slate-500 leading-tight">
              Ask about diseases, symptoms, treatments, and general health
            </p>
            <p className="sm:hidden text-[11px] text-slate-500 truncate">
              Medical &amp; health Q&amp;A
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            disabled={loading}
            aria-label="Clear chat"
            className="inline-flex items-center gap-1 sm:gap-1.5 text-xs font-medium text-slate-500 hover:text-red-600 border border-slate-200 hover:border-red-200 rounded-lg px-2 py-1.5 sm:px-3 transition-colors cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        )}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto p-2.5 sm:p-5 space-y-3 sm:space-y-4 bg-slate-50/50">
        {historyLoading ? (
          <p className="text-sm text-slate-400 text-center py-8">
            Loading conversation...
          </p>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-2 sm:px-4 py-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-50 flex items-center justify-center mb-2.5 sm:mb-3">
              <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <h2 className="text-sm sm:text-base font-semibold text-slate-800">
              How can I help with your health today?
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-md">
              I remember details from our conversation and only answer medical
              questions.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-2 mt-4 sm:mt-5 w-full sm:w-auto">
              {SAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="text-xs bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 rounded-xl sm:rounded-full px-3 py-2 text-left sm:text-center transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, index) => {
            let isUser = msg.role === "user";
            return (
              <div
                key={msg._id || index}
                className={`flex items-end sm:items-start gap-1.5 sm:gap-2.5 ${
                  isUser ? "justify-end" : "justify-start"
                }`}
              >
                {!isUser && (
                  <div className="hidden sm:flex w-8 h-8 rounded-full bg-blue-100 items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-blue-600" />
                  </div>
                )}

                <div
                  className={`max-w-[90%] sm:max-w-[78%] break-words rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 text-sm whitespace-pre-wrap leading-relaxed ${
                    isUser
                      ? "bg-blue-600 text-white rounded-br-sm"
                      : "bg-white border border-slate-200 text-slate-800 rounded-bl-sm"
                  }`}
                >
                  {msg.content}
                </div>

                {isUser && (
                  <div className="hidden sm:flex w-8 h-8 rounded-full bg-slate-200 items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4 text-slate-600" />
                  </div>
                )}
              </div>
            );
          })
        )}

        {loading && (
          <div className="flex items-start gap-2.5">
            <div className="hidden sm:flex w-8 h-8 rounded-full bg-blue-100 items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-blue-600" />
            </div>
            <div className="bg-white border border-slate-200 text-slate-400 rounded-2xl rounded-bl-sm px-3 py-2 sm:px-4 sm:py-2.5 text-sm">
              Thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-2.5 sm:p-4 border-t border-slate-200 bg-white shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about symptoms or disease..."
            disabled={loading}
            className="flex-1 min-w-0 border border-slate-200 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            aria-label="Send message"
            className="inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg px-3 sm:px-4 py-2.5 transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
        <p className="text-[10px] sm:text-[11px] text-slate-400 mt-1.5 sm:mt-2 text-center">
          For educational purposes only. Consult a doctor for medical advice.
        </p>
      </div>
    </div>
  );
};

export default AiAssistant;
