import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Sparkles,
  Video,
  Send,
  Clock,
  CheckCircle2,
  Circle,
  MessageSquare,
  Headphones,
  FileText,
  Mic
} from "lucide-react";
import { AIChatBot } from "./AIChatBot";
import { useLanguage } from "../context/LanguageContext";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
}

interface Ticket {
  id: string;
  issue: string;
  status: "Issue" | "Review" | "Resolved";
  date: string;
}

export function HelpHubScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"concierge" | "support" | "tickets">("concierge");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: t("aiGreeting"),
      sender: "ai",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isListening, setIsListening] = useState(false);

  const tickets: Ticket[] = [
    { id: "#ZEN-1024", issue: "Payment not processed", status: "Resolved", date: "May 8, 2026" },
    { id: "#ZEN-1023", issue: "Product quality concern", status: "Review", date: "May 9, 2026" },
    { id: "#ZEN-1022", issue: "Delivery delayed", status: "Issue", date: "May 10, 2026" },
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMsg: Message = {
      id: messages.length + 1,
      text: inputMessage,
      sender: "user",
    };

    setMessages([...messages, userMsg]);
    setInputMessage("");

    setTimeout(() => {
      const aiMsg: Message = {
        id: messages.length + 2,
        text: "I understand your concern. Let me help you with that right away! 💫",
        sender: "ai",
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "from-green-500 to-emerald-500";
      case "Review":
        return "from-yellow-500 to-orange-500";
      case "Issue":
        return "from-purple-500 to-pink-500";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const getProgressPercentage = (status: string) => {
    switch (status) {
      case "Issue":
        return 33;
      case "Review":
        return 66;
      case "Resolved":
        return 100;
      default:
        return 0;
    }
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-br from-black via-purple-950/20 to-black relative overflow-hidden">
      {/* Glassmorphic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [180, 270, 180],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-black/60 border-b border-purple-500/20">
        <div className="px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur rounded-2xl flex items-center justify-center border border-purple-500/30 hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex-1">
              <h1
                className="text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent tracking-tight"
                style={{
                  fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
                  textShadow: "0 0 20px rgba(168, 85, 247, 0.3)",
                }}
              >
                {t("helpHub")}
              </h1>
              <p className="text-purple-300/60 text-xs">{t("trustService")}</p>
            </div>
            <Headphones className="w-6 h-6 text-purple-400 animate-pulse" />
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 pb-4">
          <div className="flex gap-2">
            {[
              { id: "concierge", label: t("aiConcierge"), icon: Sparkles },
              { id: "support", label: t("liveSupport"), icon: Video },
              { id: "tickets", label: t("tickets"), icon: FileText },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 px-4 py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50"
                    : "bg-gray-900/50 backdrop-blur text-gray-400 border border-gray-800"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative px-6 py-6 pb-32">
        <AnimatePresence mode="wait">
          {/* AI Concierge */}
          {activeTab === "concierge" && (
            <motion.div
              key="concierge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="bg-gradient-to-br from-gray-900/80 to-purple-900/20 backdrop-blur-xl rounded-3xl p-5 border border-purple-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg opacity-50"
                    />
                    <div className="relative w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{t("aiConcierge")}</h3>
                    <p className="text-purple-300/60 text-xs">{t("alwaysHelp")}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          msg.sender === "user"
                            ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                            : "bg-gray-800/80 backdrop-blur text-white"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder={t("typeMessage")}
                    className="flex-1 bg-gray-800/50 backdrop-blur text-white px-4 py-3 rounded-2xl border border-purple-500/20 focus:border-purple-500 outline-none"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setIsListening(!isListening);
                      setTimeout(() => setIsListening(false), 2000);
                    }}
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                      isListening
                        ? "bg-gradient-to-r from-red-500 to-pink-500 animate-pulse"
                        : "bg-gray-800/50 hover:bg-gray-700"
                    }`}
                  >
                    <Mic className="w-5 h-5 text-white" />
                  </motion.button>
                  <button
                    onClick={handleSendMessage}
                    className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/50"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                {["Track Order", "Return Item", "Payment Help", "Report Issue"].map((action) => (
                  <button
                    key={action}
                    className="bg-gray-900/50 backdrop-blur text-white py-4 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all"
                  >
                    <p className="text-sm font-semibold">{action}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Live Support */}
          {activeTab === "support" && (
            <motion.div
              key="support"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="bg-gradient-to-br from-gray-900/80 to-cyan-900/20 backdrop-blur-xl rounded-3xl p-6 border border-cyan-500/20 text-center">
                <Video className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                <h3 className="text-white font-bold text-xl mb-2">Live Video Support</h3>
                <p className="text-cyan-300/60 mb-6">
                  Connect instantly with local sellers for real-time assistance
                </p>
                <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-shadow">
                  Start Video Call
                </button>
              </div>

              <div className="bg-gradient-to-br from-gray-900/80 to-purple-900/20 backdrop-blur-xl rounded-3xl p-5 border border-purple-500/20">
                <h3 className="text-white font-bold mb-3">Available Sellers</h3>
                {["Fashion Hub", "Tech Valley", "Fresh Mart"].map((seller) => (
                  <div
                    key={seller}
                    className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                        {seller[0]}
                      </div>
                      <div>
                        <p className="text-white font-semibold text-sm">{seller}</p>
                        <p className="text-green-400 text-xs flex items-center gap-1">
                          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          Online
                        </p>
                      </div>
                    </div>
                    <button className="bg-cyan-600 text-white px-4 py-2 rounded-xl text-sm font-semibold">
                      Call
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Tickets */}
          {activeTab === "tickets" && (
            <motion.div
              key="tickets"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {tickets.map((ticket, index) => (
                <motion.div
                  key={ticket.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-900/80 to-purple-900/20 backdrop-blur-xl rounded-3xl p-5 border border-purple-500/20"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-purple-400 font-bold text-sm">{ticket.id}</p>
                      <h3 className="text-white font-semibold mt-1">{ticket.issue}</h3>
                      <p className="text-gray-400 text-xs mt-1">{ticket.date}</p>
                    </div>
                    <span
                      className={`bg-gradient-to-r ${getStatusColor(
                        ticket.status
                      )} px-3 py-1 rounded-full text-white text-xs font-bold`}
                    >
                      {ticket.status}
                    </span>
                  </div>

                  {/* Neon Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>Issue</span>
                      <span>Review</span>
                      <span>Resolved</span>
                    </div>
                    <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${getProgressPercentage(ticket.status)}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getStatusColor(
                          ticket.status
                        )} rounded-full`}
                        style={{
                          boxShadow: `0 0 20px ${
                            ticket.status === "Resolved"
                              ? "rgba(34, 197, 94, 0.6)"
                              : ticket.status === "Review"
                              ? "rgba(234, 179, 8, 0.6)"
                              : "rgba(168, 85, 247, 0.6)"
                          }`,
                        }}
                      />
                    </div>
                    <div className="flex items-center gap-2 justify-between">
                      {["Issue", "Review", "Resolved"].map((step, i) => {
                        const isActive =
                          (step === "Issue" && getProgressPercentage(ticket.status) >= 33) ||
                          (step === "Review" && getProgressPercentage(ticket.status) >= 66) ||
                          (step === "Resolved" && getProgressPercentage(ticket.status) === 100);

                        return (
                          <div key={step} className="flex items-center gap-1">
                            {isActive ? (
                              <CheckCircle2 className="w-4 h-4 text-green-400" />
                            ) : (
                              <Circle className="w-4 h-4 text-gray-600" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ))}

              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-purple-500/50">
                Create New Ticket
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AIChatBot />
    </div>
  );
}
