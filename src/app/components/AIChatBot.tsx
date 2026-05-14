import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, X, Send, ShoppingBag, TrendingUp, Package, Mic, Languages } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const quickActions = [
  { icon: ShoppingBag, text: "Find Products", color: "from-purple-500 to-pink-500" },
  { icon: TrendingUp, text: "Trending Items", color: "from-blue-500 to-cyan-500" },
  { icon: Package, text: "Track Order", color: "from-green-500 to-emerald-500" },
];

export function AIChatBot() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with localized greeting when language changes
  useEffect(() => {
    setMessages([
      {
        id: 1,
        text: t("aiGreeting"),
        isUser: false,
        timestamp: new Date(),
      },
    ]);
  }, [language, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getLocalizedResponse = (): string => {
    const responses: Record<string, string[]> = {
      en: [
        "I can help you find the perfect products! What are you looking for?",
        "Based on your browsing, you might like our summer collection.",
        "I've found great deals! Want me to show you?",
        "This seller has 4.8-star rating. Would you like to proceed?",
        "Trending! 127 people bought this in 24 hours.",
      ],
      hi: [
        "मैं आपको सही प्रोडक्ट्स खोजने में मदद कर सकता हूँ! आप क्या ढूंढ रहे हैं?",
        "आपकी ब्राउज़िंग के आधार पर, आपको हमारा समर कलेक्शन पसंद आ सकता है।",
        "मुझे शानदार डील्स मिली हैं! क्या मैं आपको दिखाऊं?",
        "इस विक्रेता की रेटिंग 4.8-स्टार है। क्या आप आगे बढ़ना चाहेंगे?",
        "ट्रेंडिंग! 24 घंटों में 127 लोगों ने यह खरीदा।",
      ],
      es: [
        "¡Puedo ayudarte a encontrar los productos perfectos! ¿Qué buscas?",
        "Según tu navegación, te puede gustar nuestra colección de verano.",
        "¡He encontrado grandes ofertas! ¿Quieres que te las muestre?",
        "Este vendedor tiene calificación de 4.8 estrellas. ¿Te gustaría continuar?",
        "¡Tendencia! 127 personas compraron esto en 24 horas.",
      ],
      fr: [
        "Je peux vous aider à trouver les produits parfaits! Que cherchez-vous?",
        "Selon votre navigation, vous pourriez aimer notre collection d'été.",
        "J'ai trouvé de super offres! Voulez-vous que je vous les montre?",
        "Ce vendeur a une note de 4.8 étoiles. Voulez-vous continuer?",
        "Tendance! 127 personnes l'ont acheté en 24 heures.",
      ],
    };

    const langResponses = responses[language] || responses.en;
    return langResponses[Math.floor(Math.random() * langResponses.length)];
  };

  const sendMessage = (text?: string) => {
    const messageText = text || inputMessage;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    // Simulate AI response in the same language
    setTimeout(() => {
      const aiMessage: Message = {
        id: messages.length + 2,
        text: getLocalizedResponse(),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const handleQuickAction = (action: string) => {
    sendMessage(action);
  };

  const handleVoiceInput = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setInputMessage("Searching for products...");
    }, 2000);
  };

  return (
    <>
      {/* Floating AI Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: isOpen ? 0 : 1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-4 z-50 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/50"
      >
        <Sparkles className="w-6 h-6 text-white animate-pulse" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-4 right-4 z-50 w-80 h-[500px] bg-gray-900 rounded-3xl shadow-2xl border border-gray-800 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">{t("aiConcierge")}</h3>
                  <div className="flex items-center gap-1">
                    <Languages className="w-3 h-3 text-white/80" />
                    <p className="text-white/80 text-xs">{t("realTimeTranslation")}</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="p-4 bg-gray-800/50 border-b border-gray-800">
              <p className="text-gray-400 text-xs mb-2">Quick Actions</p>
              <div className="flex gap-2">
                {quickActions.map((action) => (
                  <button
                    key={action.text}
                    onClick={() => handleQuickAction(action.text)}
                    className={`flex-1 bg-gradient-to-r ${action.color} bg-opacity-10 backdrop-blur border border-white/10 rounded-xl p-2 flex flex-col items-center gap-1 hover:scale-105 transition-transform`}
                  >
                    <action.icon className="w-4 h-4 text-white" />
                    <span className="text-white text-xs font-medium truncate w-full text-center">
                      {action.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      message.isUser
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        : "bg-gray-800 text-white"
                    }`}
                  >
                    {!message.isUser && (
                      <div className="flex items-center gap-1 mb-1">
                        <Sparkles className="w-3 h-3 text-purple-400" />
                        <span className="text-purple-400 text-xs font-semibold">AI</span>
                      </div>
                    )}
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs opacity-60 mt-1">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-gray-800 border-t border-gray-700">
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  placeholder={t("typeMessage")}
                  className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-full border border-gray-600 focus:border-purple-500 outline-none text-sm"
                />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleVoiceInput}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isListening
                      ? "bg-gradient-to-r from-red-500 to-pink-500 animate-pulse"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  <Mic className="w-4 h-4 text-white" />
                </motion.button>
                <button
                  onClick={() => sendMessage()}
                  className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
              {isListening && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-purple-400 flex items-center gap-1"
                >
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  {t("voiceCommand")} Active...
                </motion.p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
