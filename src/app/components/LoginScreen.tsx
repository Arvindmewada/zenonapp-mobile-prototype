import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ShoppingBag, Phone, Sparkles, Zap, User, Store } from "lucide-react";
import { AIChatBot } from "./AIChatBot";
import { useLanguage } from "../context/LanguageContext";

export function LoginScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [userType, setUserType] = useState<"buyer" | "seller">("buyer");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleLogin = () => {
    if (userType === "seller") {
      navigate("/seller-dashboard");
    } else {
      navigate("/home");
    }
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-gradient-to-br from-black via-purple-950/30 to-black flex flex-col relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative flex-1 flex flex-col px-6 py-12"
      >
        {/* Logo */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-50"
            />
            <div className="relative bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-2xl shadow-lg">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
          </div>
          <div>
            <h1
              className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight"
              style={{
                fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
                textShadow: "0 0 20px rgba(168, 85, 247, 0.3)",
              }}
            >
              {t("appName")}
            </h1>
            <p className="text-purple-400/60 text-xs">{t("tagline")}</p>
          </div>
        </motion.div>

        <div className="flex-1 flex flex-col justify-center gap-8">
          {/* Welcome Text */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-4xl font-black bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent mb-3">
              {t("welcomeBack")}
            </h2>
            <p className="text-purple-300/60 text-lg">{t("signInContinue")}</p>
          </motion.div>

          <div className="space-y-6">
            {/* Phone Input */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <label className="text-sm text-purple-300/80 mb-3 block font-semibold">
                {t("mobileNumber")}
              </label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400/60 group-focus-within:text-purple-400 transition-colors" />
                <input
                  type="tel"
                  placeholder={t("enterMobile")}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-gray-900/50 backdrop-blur text-white pl-12 pr-4 py-4 rounded-2xl border-2 border-purple-500/20 focus:border-purple-500 outline-none transition-all"
                />
              </div>
            </motion.div>

            {/* User Type */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <label className="text-sm text-purple-300/80 mb-3 block font-semibold">
                {t("chooseJourney")}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setUserType("buyer")}
                  className={`relative overflow-hidden py-5 rounded-2xl border-2 transition-all ${
                    userType === "buyer"
                      ? "bg-gradient-to-br from-purple-600 to-pink-600 border-purple-500 shadow-lg shadow-purple-500/50"
                      : "bg-gray-900/50 backdrop-blur border-gray-800"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <User className={`w-6 h-6 ${userType === "buyer" ? "text-white" : "text-gray-400"}`} />
                    <span className={`font-bold ${userType === "buyer" ? "text-white" : "text-gray-400"}`}>
                      {t("buyer")}
                    </span>
                  </div>
                  {userType === "buyer" && (
                    <motion.div
                      layoutId="userTypeGlow"
                      className="absolute inset-0 bg-gradient-to-br from-purple-500/50 to-pink-500/50 blur-xl"
                    />
                  )}
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setUserType("seller")}
                  className={`relative overflow-hidden py-5 rounded-2xl border-2 transition-all ${
                    userType === "seller"
                      ? "bg-gradient-to-br from-cyan-600 to-blue-600 border-cyan-500 shadow-lg shadow-cyan-500/50"
                      : "bg-gray-900/50 backdrop-blur border-gray-800"
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Store className={`w-6 h-6 ${userType === "seller" ? "text-white" : "text-gray-400"}`} />
                    <span className={`font-bold ${userType === "seller" ? "text-white" : "text-gray-400"}`}>
                      {t("seller")}
                    </span>
                  </div>
                  {userType === "seller" && (
                    <motion.div
                      layoutId="userTypeGlow"
                      className="absolute inset-0 bg-gradient-to-br from-cyan-500/50 to-blue-500/50 blur-xl"
                    />
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Login Button */}
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              className="relative group w-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-purple-500/50 overflow-hidden"
            >
              <motion.div
                animate={{ x: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <span className="relative flex items-center justify-center gap-2">
                {t("loginOTP")}
                <Zap className="w-5 h-5" />
              </span>
            </motion.button>
          </div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <p className="text-purple-400/40 text-sm">
            By continuing, you agree to our{" "}
            <span className="text-purple-400/60 underline">Terms</span> &{" "}
            <span className="text-purple-400/60 underline">Privacy Policy</span>
          </p>

          <div className="mt-4 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <p className="text-purple-400/60 text-xs">Powered by Neural AI</p>
          </div>
        </motion.div>
      </motion.div>

      <AIChatBot />
    </div>
  );
}
