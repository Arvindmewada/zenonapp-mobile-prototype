import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { TrendingUp, Flame, Zap, Eye } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const trendingProducts = [
  {
    id: 1,
    name: "Neon Streetwear Hoodie",
    price: "₹2,499",
    originalPrice: "₹4,999",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=400&fit=crop",
    views: "45K",
    category: "Fashion",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 2,
    name: "Wireless AirPods Pro",
    price: "₹8,999",
    originalPrice: "₹12,999",
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=300&h=400&fit=crop",
    views: "89K",
    category: "Tech",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: 3,
    name: "Vintage Polaroid Camera",
    price: "₹3,999",
    originalPrice: "₹6,999",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&h=400&fit=crop",
    views: "32K",
    category: "Gadgets",
    gradient: "from-pink-500 to-orange-500",
  },
];

export function TrendingSection() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="px-6 py-6 bg-gradient-to-b from-purple-950/20 via-transparent to-transparent">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <Flame className="w-8 h-8 text-orange-500" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-orange-500 blur-xl opacity-50"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            {t("trending")}
          </h2>
          <p className="text-purple-300/60 text-xs">{t("trendingSubtitle")}</p>
        </div>
        <TrendingUp className="w-5 h-5 text-pink-400 animate-bounce" />
      </div>

      {/* Horizontal Scroll */}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
        {trendingProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => navigate(`/product/${product.id}`)}
            className="relative flex-shrink-0 w-48 group cursor-pointer"
          >
            {/* Card */}
            <div className="relative bg-gradient-to-br from-gray-900/80 to-purple-900/30 backdrop-blur rounded-3xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all hover:scale-105">
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Category Badge */}
                <div className={`absolute top-3 right-3 bg-gradient-to-r ${product.gradient} px-3 py-1 rounded-full`}>
                  <span className="text-white text-xs font-bold">{product.category}</span>
                </div>

                {/* Views */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1">
                  <Eye className="w-3 h-3 text-cyan-400" />
                  <span className="text-white text-xs font-bold">{product.views}</span>
                </div>

                {/* Trending Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap className="w-12 h-12 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
                  </motion.div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className="text-white font-bold text-sm mb-1 line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400 line-through">
                        {product.originalPrice}
                      </p>
                      <p className={`text-lg font-bold bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`}>
                        {product.price}
                      </p>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      className={`bg-gradient-to-r ${product.gradient} px-4 py-2 rounded-xl text-white text-xs font-bold shadow-lg`}
                    >
                      {t("buyNow")}
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-r ${product.gradient} blur-2xl opacity-0 group-hover:opacity-30 transition-opacity -z-10 rounded-3xl`} />
          </motion.div>
        ))}
      </div>

      {/* View All */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-2xl text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-shadow"
      >
        <Flame className="w-5 h-5" />
        View All Trending
      </motion.button>
    </div>
  );
}
