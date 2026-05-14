import { useNavigate } from "react-router";
import { ArrowLeft, Settings, Heart, Package, Clock, LogOut, HeadphonesIcon } from "lucide-react";
import { AIChatBot } from "./AIChatBot";
import { useLanguage } from "../context/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

const orderHistory = [
  {
    id: 1,
    product: "Summer Dress",
    price: "₹999",
    status: "Delivered",
    date: "May 1, 2026",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    product: "Cotton T-Shirt",
    price: "₹499",
    status: "In Transit",
    date: "May 3, 2026",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    product: "Denim Jeans",
    price: "₹1,299",
    status: "Processing",
    date: "May 4, 2026",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop",
  },
];

export function ProfileScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-black flex flex-col overflow-y-auto">
      <div className="sticky top-0 bg-black z-10 px-6 py-4 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/home")}
            className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-xl font-bold text-white">Profile</h1>
          <button className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="flex-1 px-6 py-6">
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              AK
            </div>
            <div className="absolute bottom-0 right-0 w-7 h-7 bg-green-500 border-4 border-black rounded-full" />
          </div>
          <h2 className="text-white text-2xl font-bold mb-1">Akash Kumar</h2>
          <p className="text-gray-400">akash.k@email.com</p>
          <p className="text-gray-500 text-sm">+91 98765 43210</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-gray-900 p-4 rounded-2xl text-center">
            <Package className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <p className="text-white text-xl font-bold">12</p>
            <p className="text-gray-400 text-xs">Orders</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-2xl text-center">
            <Heart className="w-6 h-6 text-pink-400 mx-auto mb-2" />
            <p className="text-white text-xl font-bold">45</p>
            <p className="text-gray-400 text-xs">Saved</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-2xl text-center">
            <Clock className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="text-white text-xl font-bold">8</p>
            <p className="text-gray-400 text-xs">Watched</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-white text-lg font-bold mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {orderHistory.map((order) => (
              <div
                key={order.id}
                className="bg-gray-900 p-4 rounded-2xl flex items-center gap-4"
              >
                <img
                  src={order.image}
                  alt={order.product}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-white font-semibold mb-1">
                    {order.product}
                  </h4>
                  <p className="text-gray-400 text-sm mb-1">{order.date}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      order.status === "Delivered"
                        ? "bg-green-500/20 text-green-400"
                        : order.status === "In Transit"
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-white font-bold">{order.price}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <button className="w-full bg-gray-900 text-white p-4 rounded-2xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
            <Heart className="w-5 h-5 text-pink-400" />
            <span className="flex-1 text-left font-semibold">{t("savedItems")}</span>
            <span className="text-gray-400">45</span>
          </button>

          <button className="w-full bg-gray-900 text-white p-4 rounded-2xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
            <Package className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left font-semibold">{t("orderHistory")}</span>
            <span className="text-gray-400">12</span>
          </button>

          <button
            onClick={() => navigate("/help")}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-2xl flex items-center gap-3 hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/30"
          >
            <HeadphonesIcon className="w-5 h-5" />
            <span className="flex-1 text-left font-semibold">{t("helpHub")}</span>
          </button>

          <button className="w-full bg-gray-900 text-white p-4 rounded-2xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
            <Settings className="w-5 h-5 text-purple-400" />
            <span className="flex-1 text-left font-semibold">{t("settings")}</span>
          </button>
        </div>

        <button
          onClick={() => navigate("/login")}
          className="w-full bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-2xl flex items-center justify-center gap-3 font-semibold hover:bg-red-500/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          {t("logout")}
        </button>
      </div>

      <AIChatBot />
    </div>
  );
}
