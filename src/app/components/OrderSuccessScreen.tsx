import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { CheckCircle, Package, Home, Receipt } from "lucide-react";
import confetti from "canvas-confetti";

export function OrderSuccessScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    // Confetti animation
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#a855f7", "#ec4899", "#8b5cf6"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#a855f7", "#ec4899", "#8b5cf6"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-black flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="mb-8"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-50"
          />
          <div className="relative w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <CheckCircle className="w-20 h-20 text-white" />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-3">
          Order Placed Successfully! 🎉
        </h1>
        <p className="text-gray-400 text-lg mb-2">
          Thank you for your purchase
        </p>
        <p className="text-gray-500 text-sm">
          Order ID: #BL{Math.floor(Math.random() * 1000000)}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full bg-gray-900 rounded-2xl p-6 mb-8"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
            <Package className="w-6 h-6 text-purple-400" />
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold">Estimated Delivery</p>
            <p className="text-gray-400 text-sm">May 8-10, 2026</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-semibold">Order Confirmed</p>
              <p className="text-gray-500 text-xs">May 5, 2026</p>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-4">
            <div className="w-0.5 h-8 bg-gray-800" />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-gray-500 rounded-full" />
            </div>
            <div className="flex-1">
              <p className="text-gray-400 text-sm">Shipped</p>
              <p className="text-gray-600 text-xs">Pending</p>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-4">
            <div className="w-0.5 h-8 bg-gray-800" />
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-gray-500 rounded-full" />
            </div>
            <div className="flex-1">
              <p className="text-gray-400 text-sm">Delivered</p>
              <p className="text-gray-600 text-xs">Pending</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="w-full space-y-3"
      >
        <button
          onClick={() => navigate("/profile")}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
        >
          <Receipt className="w-5 h-5" />
          View Order Details
        </button>

        <button
          onClick={() => navigate("/home")}
          className="w-full bg-gray-900 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 border border-gray-800"
        >
          <Home className="w-5 h-5" />
          Continue Shopping
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 p-4 rounded-2xl"
      >
        <p className="text-white text-sm text-center">
          📧 Order confirmation sent to your email
        </p>
      </motion.div>
    </div>
  );
}
