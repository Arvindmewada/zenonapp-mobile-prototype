import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Home, Compass, User, Heart, MessageCircle, Share2, ShoppingBag, Scan, Sparkles } from "lucide-react";
import { AIChatBot } from "./AIChatBot";
import { TrendingSection } from "./TrendingSection";
import { useLanguage } from "../context/LanguageContext";

const categories = ["All", "Clothes", "Electronics", "Grocery", "Home", "Beauty"];

const liveStreams = [
  {
    id: 1,
    seller: "Fashion Hub",
    viewers: "2.3K",
    product: "Summer Dress Collection",
    price: "₹999",
    thumbnail: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=700&fit=crop",
  },
  {
    id: 2,
    seller: "Tech Valley",
    viewers: "5.1K",
    product: "Latest Smartphones",
    price: "₹24,999",
    thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=700&fit=crop",
  },
  {
    id: 3,
    seller: "Fresh Mart",
    viewers: "890",
    product: "Organic Vegetables",
    price: "₹299",
    thumbnail: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=700&fit=crop",
  },
  {
    id: 4,
    seller: "Style Studio",
    viewers: "3.7K",
    product: "Designer Jewelry",
    price: "₹1,499",
    thumbnail: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=700&fit=crop",
  },
];

export function HomeScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-gradient-to-b from-black via-purple-950/10 to-black flex flex-col">
      <div className="flex-1 overflow-hidden">
        {/* Futuristic Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative px-6 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              {t("discover")}
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => navigate("/scan")}
                className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur rounded-full flex items-center justify-center border border-cyan-500/30 hover:scale-110 transition-transform"
              >
                <Scan className="w-5 h-5 text-cyan-400" />
              </button>
              <button
                onClick={() => navigate("/cart")}
                className="relative w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur rounded-full flex items-center justify-center border border-purple-500/30 hover:scale-110 transition-transform"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white text-xs flex items-center justify-center font-bold shadow-lg shadow-purple-500/50">
                  3
                </span>
              </button>
            </div>
          </div>

          {/* Futuristic Categories */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-6 py-2.5 rounded-2xl whitespace-nowrap transition-all font-semibold ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50"
                    : "bg-gray-900/50 backdrop-blur text-gray-400 border border-gray-800"
                }`}
              >
                {selectedCategory === cat && (
                  <motion.div
                    layoutId="categoryIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1">
                  {cat}
                  {selectedCategory === cat && <Sparkles className="w-3 h-3" />}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="relative h-full overflow-y-scroll scrollbar-hide pb-20">
          <TrendingSection />

          <div className="px-6 py-4">
            <h2 className="text-white text-xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t("liveShopping")}
            </h2>
          </div>

          <div className="snap-y snap-mandatory">
          {liveStreams.map((stream, index) => (
            <motion.div
              key={stream.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="h-[calc(100vh-12rem)] snap-start relative cursor-pointer"
              onClick={() => navigate(`/live/${stream.id}`)}
            >
              <img
                src={stream.thumbnail}
                alt={stream.product}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <motion.span
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5 shadow-lg shadow-red-500/50"
                >
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  LIVE
                </motion.span>
                <span className="bg-black/60 backdrop-blur-xl text-white text-xs px-3 py-1.5 rounded-full border border-white/10 font-semibold">
                  👁️ {stream.viewers}
                </span>
              </div>

              <div className="absolute right-4 bottom-32 flex flex-col gap-5">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-500/20 to-red-500/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-pink-500/30 group-hover:scale-110 transition-transform shadow-lg">
                    <Heart className="w-6 h-6 text-pink-400" />
                  </div>
                  <span className="text-white text-xs font-bold">12K</span>
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-cyan-500/30 group-hover:scale-110 transition-transform shadow-lg">
                    <MessageCircle className="w-6 h-6 text-cyan-400" />
                  </div>
                  <span className="text-white text-xs font-bold">234</span>
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="flex flex-col items-center gap-1 group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-purple-500/30 group-hover:scale-110 transition-transform shadow-lg">
                    <Share2 className="w-6 h-6 text-purple-400" />
                  </div>
                </motion.button>
              </div>

              <div className="absolute bottom-20 left-4 right-20">
                <h3 className="text-white font-semibold text-lg mb-1">
                  {stream.seller}
                </h3>
                <p className="text-gray-300 text-sm mb-3">{stream.product}</p>

                <div className="bg-gray-900/80 backdrop-blur-xl rounded-3xl p-4 flex items-center justify-between border border-purple-500/20 shadow-2xl">
                  <div>
                    <p className="text-purple-300/80 text-xs mb-1">{t("startingFrom")}</p>
                    <p className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-2xl font-bold">
                      {stream.price}
                    </p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-shadow"
                  >
                    {t("buyNow")}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </div>

      <div className="relative bg-gray-900/80 backdrop-blur-xl border-t border-purple-500/20 px-6 py-3">
        <div className="flex items-center justify-around relative">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setActiveTab("home")}
            className="flex flex-col items-center gap-1 py-2 relative"
          >
            <Home className={`w-6 h-6 ${activeTab === "home" ? "text-purple-400" : "text-gray-500"}`} />
            <span className={`text-xs font-semibold ${activeTab === "home" ? "text-purple-400" : "text-gray-500"}`}>
              {t("home")}
            </span>
            {activeTab === "home" && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg shadow-purple-500/50"
              />
            )}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setActiveTab("explore");
              navigate("/explore");
            }}
            className="flex flex-col items-center gap-1 py-2 relative"
          >
            <Compass className={`w-6 h-6 ${activeTab === "explore" ? "text-cyan-400" : "text-gray-500"}`} />
            <span className={`text-xs font-semibold ${activeTab === "explore" ? "text-cyan-400" : "text-gray-500"}`}>
              {t("explore")}
            </span>
            {activeTab === "explore" && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-lg shadow-cyan-500/50"
              />
            )}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setActiveTab("profile");
              navigate("/profile");
            }}
            className="flex flex-col items-center gap-1 py-2 relative"
          >
            <User className={`w-6 h-6 ${activeTab === "profile" ? "text-pink-400" : "text-gray-500"}`} />
            <span className={`text-xs font-semibold ${activeTab === "profile" ? "text-pink-400" : "text-gray-500"}`}>
              {t("profile")}
            </span>
            {activeTab === "profile" && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full shadow-lg shadow-pink-500/50"
              />
            )}
          </motion.button>
        </div>
      </div>

      <AIChatBot />
    </div>
  );
}
