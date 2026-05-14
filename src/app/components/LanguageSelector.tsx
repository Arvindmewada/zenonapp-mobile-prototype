import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, Check } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: "en" as const, name: t("english"), flag: "🇬🇧" },
    { code: "hi" as const, name: t("hindi"), flag: "🇮🇳" },
    { code: "es" as const, name: t("spanish"), flag: "🇪🇸" },
    { code: "fr" as const, name: t("french"), flag: "🇫🇷" },
  ];

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="relative group"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity"
        />
        <div className="relative w-12 h-12 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-purple-500/30">
          <Globe className="w-6 h-6 text-purple-400" />
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-gradient-to-br from-gray-900/95 to-purple-900/30 backdrop-blur-xl rounded-3xl p-6 border border-purple-500/30 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl flex items-center justify-center">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <h2
                    className="text-xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
                    style={{
                      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
                      textShadow: "0 0 20px rgba(168, 85, 247, 0.3)",
                    }}
                  >
                    {t("selectLanguage")}
                  </h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <span className="text-white text-lg">✕</span>
                </button>
              </div>

              {/* Languages */}
              <div className="space-y-3">
                {languages.map((lang, index) => (
                  <motion.button
                    key={lang.code}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all ${
                      language === lang.code
                        ? "bg-gradient-to-r from-purple-600 to-cyan-600 shadow-lg shadow-purple-500/50"
                        : "bg-gray-800/50 backdrop-blur hover:bg-gray-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{lang.flag}</span>
                      <span className="text-white font-semibold">{lang.name}</span>
                    </div>
                    {language === lang.code && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
                      >
                        <Check className="w-5 h-5 text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur rounded-2xl p-4 border border-cyan-500/20">
                <p className="text-cyan-300/80 text-sm text-center">
                  ✨ {t("realTimeTranslation")} Enabled
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
