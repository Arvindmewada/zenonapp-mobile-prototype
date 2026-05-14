import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, MapPin, User, Phone, Mail } from "lucide-react";
import { motion } from "motion/react";
import { AIChatBot } from "./AIChatBot";

export function CheckoutScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "Akash Kumar",
    phone: "+91 98765 43210",
    email: "akash.k@email.com",
    address: "123, MG Road, Bangalore",
    pincode: "560001",
  });

  const orderSummary = {
    items: 3,
    subtotal: 1997,
    shipping: 50,
    discount: 200,
    total: 1847,
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
          <h1 className="text-2xl font-bold text-white">Checkout</h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className="text-white font-bold text-lg mb-4">
            Delivery Information
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-gray-400 text-sm mb-2 flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Delivery Address
              </label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                rows={3}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none resize-none"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">
                Pincode
              </label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => handleInputChange("pincode", e.target.value)}
                className="w-full bg-gray-900 text-white px-4 py-3 rounded-xl border border-gray-800 focus:border-purple-500 outline-none"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <h2 className="text-white font-bold text-lg mb-4">Order Summary</h2>

          <div className="bg-gray-900 rounded-2xl p-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-gray-400">
                <span>Items ({orderSummary.items})</span>
                <span>₹{orderSummary.subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-gray-400">
                <span>Delivery</span>
                <span>₹{orderSummary.shipping}</span>
              </div>
              <div className="flex items-center justify-between text-green-400">
                <span>Discount</span>
                <span>-₹{orderSummary.discount}</span>
              </div>
              <div className="border-t border-gray-800 pt-3 flex items-center justify-between text-white text-xl font-bold">
                <span>Total</span>
                <span>₹{orderSummary.total}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 p-4 rounded-2xl mb-6">
          <p className="text-white text-sm">
            📦 Estimated delivery: <span className="font-bold">2-3 business days</span>
          </p>
        </div>
      </div>

      <div className="bg-gray-900 border-t border-gray-800 px-6 py-4 sticky bottom-0">
        <button
          onClick={() => navigate("/payment")}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-semibold text-lg"
        >
          Continue to Payment
        </button>
      </div>

      <AIChatBot />
    </div>
  );
}
