import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, CreditCard, Smartphone, Building, Wallet, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { AIChatBot } from "./AIChatBot";

type PaymentMethod = "card" | "upi" | "netbanking" | "wallet";

export function PaymentScreen() {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const totalAmount = 1847;

  const paymentMethods = [
    { id: "upi" as PaymentMethod, name: "UPI", icon: Smartphone, recommended: true },
    { id: "card" as PaymentMethod, name: "Card", icon: CreditCard, recommended: false },
    { id: "netbanking" as PaymentMethod, name: "Net Banking", icon: Building, recommended: false },
    { id: "wallet" as PaymentMethod, name: "Wallet", icon: Wallet, recommended: false },
  ];

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      navigate("/order-success");
    }, 2000);
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-black flex flex-col overflow-y-auto">
      <div className="sticky top-0 bg-black z-10 px-6 py-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Payment</h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-6">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 mb-6">
          <p className="text-white/80 text-sm mb-1">Amount to Pay</p>
          <p className="text-white text-4xl font-bold">₹{totalAmount}</p>
        </div>

        <h2 className="text-white font-bold text-lg mb-4">Select Payment Method</h2>

        <div className="space-y-3 mb-6">
          {paymentMethods.map((method) => (
            <motion.button
              key={method.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMethod(method.id)}
              className={`w-full bg-gray-900 rounded-2xl p-4 flex items-center gap-4 border-2 transition-all ${
                selectedMethod === method.id
                  ? "border-purple-500"
                  : "border-gray-800"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  selectedMethod === method.id
                    ? "bg-purple-500"
                    : "bg-gray-800"
                }`}
              >
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white font-semibold">{method.name}</p>
                {method.recommended && (
                  <p className="text-green-400 text-xs">Recommended</p>
                )}
              </div>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === method.id
                    ? "border-purple-500 bg-purple-500"
                    : "border-gray-600"
                }`}
              >
                {selectedMethod === method.id && (
                  <CheckCircle className="w-5 h-5 text-white" />
                )}
              </div>
            </motion.button>
          ))}
        </div>

        {selectedMethod === "upi" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Enter UPI ID
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@upi"
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
              />
            </div>

            <div className="bg-gray-900 rounded-2xl p-4">
              <p className="text-white font-semibold mb-3">Popular UPI Apps</p>
              <div className="grid grid-cols-3 gap-3">
                {["GPay", "PhonePe", "Paytm"].map((app) => (
                  <button
                    key={app}
                    className="bg-gray-800 text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-700 transition-colors"
                  >
                    {app}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {selectedMethod === "card" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Card Number
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">CVV</label>
                <input
                  type="password"
                  value={cardCVV}
                  onChange={(e) => setCardCVV(e.target.value)}
                  placeholder="123"
                  maxLength={3}
                  className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
                />
              </div>
            </div>
          </motion.div>
        )}

        {selectedMethod === "netbanking" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <p className="text-gray-400 text-sm">Select Your Bank</p>
            {["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank"].map((bank) => (
              <button
                key={bank}
                className="w-full bg-gray-900 text-white py-4 px-4 rounded-xl text-left font-semibold hover:bg-gray-800 transition-colors"
              >
                {bank}
              </button>
            ))}
          </motion.div>
        )}

        {selectedMethod === "wallet" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <p className="text-gray-400 text-sm">Select Wallet</p>
            {["Paytm", "PhonePe", "Amazon Pay", "MobiKwik"].map((wallet) => (
              <button
                key={wallet}
                className="w-full bg-gray-900 text-white py-4 px-4 rounded-xl text-left font-semibold hover:bg-gray-800 transition-colors"
              >
                {wallet}
              </button>
            ))}
          </motion.div>
        )}

        <div className="mt-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 p-4 rounded-2xl">
          <p className="text-white text-sm">
            🔒 Your payment is 100% secure and encrypted
          </p>
        </div>
      </div>

      <div className="bg-gray-900 border-t border-gray-800 px-6 py-4 sticky bottom-0">
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-semibold text-lg disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            `Pay ₹${totalAmount}`
          )}
        </button>
      </div>

      <AIChatBot />
    </div>
  );
}
