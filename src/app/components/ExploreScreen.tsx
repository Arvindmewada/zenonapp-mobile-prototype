import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  Grid3x3,
  Sparkles,
  Eye,
  Heart,
  ShoppingBag,
  Zap,
  Mic
} from "lucide-react";
import { AIChatBot } from "./AIChatBot";
import { useLanguage } from "../context/LanguageContext";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  is3D: boolean;
  views: string;
  likes: string;
}

export function ExploreScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selected3DProduct, setSelected3DProduct] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [isListening, setIsListening] = useState(false);

  const categories = ["All", "Fashion", "Tech", "Home", "Beauty", "Sports"];

  const products: Product[] = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: "₹5,999",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      category: "Tech",
      is3D: true,
      views: "12K",
      likes: "2.3K",
    },
    {
      id: 2,
      name: "Designer Sunglasses",
      price: "₹2,499",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
      category: "Fashion",
      is3D: true,
      views: "8.5K",
      likes: "1.8K",
    },
    {
      id: 3,
      name: "Smart Watch Pro",
      price: "₹8,999",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      category: "Tech",
      is3D: true,
      views: "15K",
      likes: "3.2K",
    },
    {
      id: 4,
      name: "Leather Backpack",
      price: "₹3,999",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      category: "Fashion",
      is3D: true,
      views: "6.7K",
      likes: "1.5K",
    },
    {
      id: 5,
      name: "Running Shoes",
      price: "₹4,499",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      category: "Sports",
      is3D: true,
      views: "9.2K",
      likes: "2.1K",
    },
    {
      id: 6,
      name: "Minimalist Desk Lamp",
      price: "₹1,999",
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
      category: "Home",
      is3D: true,
      views: "5.3K",
      likes: "1.2K",
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-br from-black via-purple-950/20 to-black relative">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -100, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-black/60 border-b border-purple-500/20">
        <div className="px-6 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur rounded-2xl flex items-center justify-center border border-purple-500/30 hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <h1
              className="flex-1 text-2xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent tracking-tight"
              style={{
                fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
                textShadow: "0 0 20px rgba(168, 85, 247, 0.3)",
              }}
            >
              {t("explore3D")}
            </h1>
            <button className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur rounded-2xl flex items-center justify-center border border-cyan-500/30">
              <SlidersHorizontal className="w-5 h-5 text-cyan-400" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400/60" />
            <input
              type="text"
              placeholder={t("searchNeural")}
              className="w-full bg-gray-900/50 backdrop-blur text-white pl-12 pr-14 py-3 rounded-2xl border border-purple-500/20 focus:border-purple-500 outline-none"
            />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setIsListening(!isListening);
                setTimeout(() => setIsListening(false), 2000);
              }}
              className={`absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                isListening
                  ? "bg-gradient-to-r from-red-500 to-pink-500 animate-pulse"
                  : "bg-purple-500/20 hover:bg-purple-500/30"
              }`}
            >
              <Mic className="w-4 h-4 text-white" />
            </motion.button>
          </div>
        </div>

        {/* Categories */}
        <div className="px-6 pb-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-2xl whitespace-nowrap font-semibold text-sm transition-all ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50"
                    : "bg-gray-900/50 backdrop-blur text-gray-400 border border-gray-800"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="relative px-6 py-6 pb-24">
        <div className="flex items-center justify-between mb-4">
          <p className="text-white font-semibold">
            <span className="text-purple-400">{filteredProducts.length}</span> {t("neuralProducts")}
          </p>
          <Grid3x3 className="w-5 h-5 text-purple-400" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelected3DProduct(product.id)}
              className="relative bg-gradient-to-br from-gray-900/80 to-purple-900/20 backdrop-blur-xl rounded-3xl overflow-hidden border border-purple-500/20 cursor-pointer group"
            >
              {/* 3D Image Container */}
              <div className="relative aspect-square overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Neural 3D Badge */}
                {product.is3D && (
                  <div className="absolute top-2 left-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="relative"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-md opacity-60" />
                      <div className="relative bg-gradient-to-r from-cyan-600 to-blue-600 px-2 py-1 rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-bold">Neural 3D</span>
                      </div>
                    </motion.div>
                  </div>
                )}

                {/* 360° View Icon */}
                {product.is3D && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute top-2 right-2 w-8 h-8 bg-black/60 backdrop-blur rounded-full flex items-center justify-center border border-purple-500/30"
                  >
                    <Zap className="w-4 h-4 text-purple-400" />
                  </motion.div>
                )}

                {/* Stats */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                  <div className="flex items-center gap-1 bg-black/60 backdrop-blur px-2 py-1 rounded-full">
                    <Eye className="w-3 h-3 text-cyan-400" />
                    <span className="text-white text-xs font-bold">{product.views}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-black/60 backdrop-blur px-2 py-1 rounded-full">
                    <Heart className="w-3 h-3 text-pink-400" />
                    <span className="text-white text-xs font-bold">{product.likes}</span>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20"
                  >
                    <p className="text-white text-sm font-bold flex items-center gap-2">
                      <Zap className="w-4 h-4" />
                      {t("view360")}
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-3">
                <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-bold">
                    {product.price}
                  </p>
                  <button className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                    <ShoppingBag className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3D View Modal */}
      <AnimatePresence>
        {selected3DProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-6"
            onClick={() => setSelected3DProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-gradient-to-br from-gray-900/90 to-purple-900/30 backdrop-blur-xl rounded-3xl p-6 border border-purple-500/30"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-bold text-lg">3D Product View</h3>
                <button
                  onClick={() => setSelected3DProduct(null)}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center"
                >
                  <span className="text-white">✕</span>
                </button>
              </div>

              {/* 3D Animation Placeholder */}
              <div className="relative aspect-square bg-gradient-to-br from-purple-900/20 to-cyan-900/20 rounded-2xl overflow-hidden mb-4">
                <motion.div
                  drag
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  onDrag={(e, info) => setRotation(rotation + info.offset.x * 0.5)}
                  className="w-full h-full flex items-center justify-center"
                >
                  <motion.img
                    src={products.find((p) => p.id === selected3DProduct)?.image}
                    alt="3D Product"
                    animate={{ rotateY: rotation }}
                    className="w-4/5 h-4/5 object-contain"
                    style={{ transformStyle: "preserve-3d" }}
                  />
                </motion.div>

                {/* 3D Indicators */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className="bg-black/60 backdrop-blur px-3 py-1.5 rounded-full">
                    <p className="text-cyan-400 text-xs font-bold flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Neural 3D
                    </p>
                  </div>
                  <div className="bg-black/60 backdrop-blur px-3 py-1.5 rounded-full">
                    <p className="text-purple-400 text-xs font-bold">360° Active</p>
                  </div>
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                  <p className="text-white/60 text-xs">← Drag to rotate →</p>
                </div>
              </div>

              <button
                onClick={() => navigate(`/product/${selected3DProduct}`)}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-purple-500/50"
              >
                View Product Details
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AIChatBot />
    </div>
  );
}
