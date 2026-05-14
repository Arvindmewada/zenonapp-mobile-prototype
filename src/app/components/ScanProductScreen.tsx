import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Camera, Image as ImageIcon, Sparkles, Zap, Search } from "lucide-react";
import { AIChatBot } from "./AIChatBot";

export function ScanProductScreen() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedProducts, setScannedProducts] = useState<any[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mockProducts = [
    {
      id: 1,
      name: "Designer Sneakers",
      price: "₹3,999",
      match: "98%",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
      seller: "SneakerHub Live",
      isLive: true,
    },
    {
      id: 2,
      name: "Premium Sports Shoes",
      price: "₹2,999",
      match: "92%",
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=300&fit=crop",
      seller: "FootGear Store",
      isLive: false,
    },
    {
      id: 3,
      name: "Casual Sneakers",
      price: "₹1,999",
      match: "87%",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=300&h=300&fit=crop",
      seller: "TrendyKicks",
      isLive: true,
    },
  ];

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setScannedProducts(mockProducts);
      setIsScanning(false);
    }, 2000);
  };

  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = () => {
    handleScan();
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-black via-purple-950/20 to-black">
      {/* Futuristic Header */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-black/60 border-b border-purple-500/20">
        <div className="px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur rounded-2xl flex items-center justify-center border border-purple-500/30 hover:scale-105 transition-transform"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                AI Vision Search
              </h1>
              <p className="text-purple-300/60 text-xs">Powered by Neural Vision AI</p>
            </div>
            <Sparkles className="w-6 h-6 text-purple-400 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="px-6 py-8">
        {/* Scan Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8"
        >
          <div className="relative aspect-square bg-gradient-to-br from-purple-900/30 via-pink-900/20 to-blue-900/30 rounded-3xl border-2 border-dashed border-purple-500/40 overflow-hidden backdrop-blur">
            {/* Animated scan lines */}
            {isScanning && (
              <motion.div
                animate={{ y: ["0%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
              />
            )}

            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-purple-400 rounded-tl-xl" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-pink-400 rounded-tr-xl" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400 rounded-bl-xl" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-purple-400 rounded-br-xl" />

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {isScanning ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-24 h-24 border-4 border-purple-500/30 border-t-purple-500 rounded-full"
                />
              ) : (
                <>
                  <Camera className="w-20 h-20 text-purple-400/40 mb-4" />
                  <p className="text-purple-300/60 text-sm">Position product in frame</p>
                </>
              )}
            </div>
          </div>

          {/* Scan Status */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur rounded-2xl p-4 border border-purple-500/30"
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Zap className="w-5 h-5 text-cyan-400 animate-pulse" />
                    <span className="absolute inset-0 animate-ping">
                      <Zap className="w-5 h-5 text-cyan-400 opacity-75" />
                    </span>
                  </div>
                  <p className="text-white text-sm font-semibold">
                    AI analyzing product...
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleScan}
            disabled={isScanning}
            className="relative group overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-2xl shadow-lg shadow-purple-500/50 disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex flex-col items-center gap-2">
              <Camera className="w-6 h-6 text-white" />
              <span className="text-white font-bold text-sm">Scan Now</span>
            </div>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleImageUpload}
            disabled={isScanning}
            className="relative group overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 p-6 rounded-2xl shadow-lg shadow-blue-500/50 disabled:opacity-50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex flex-col items-center gap-2">
              <ImageIcon className="w-6 h-6 text-white" />
              <span className="text-white font-bold text-sm">Upload</span>
            </div>
          </motion.button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Results */}
        {scannedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-bold text-xl">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Found {scannedProducts.length} Matches
                </span>
              </h2>
              <Search className="w-5 h-5 text-purple-400" />
            </div>

            <div className="space-y-4">
              {scannedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="relative group bg-gradient-to-br from-gray-900/80 to-purple-900/20 backdrop-blur rounded-3xl p-4 border border-purple-500/20 hover:border-purple-500/50 transition-all cursor-pointer overflow-hidden"
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-pink-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative flex gap-4">
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-24 h-24 rounded-2xl object-cover border-2 border-purple-500/30"
                      />
                      {product.isLive && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg shadow-red-500/50">
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                          LIVE
                        </span>
                      )}
                      <span className="absolute -bottom-2 -left-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        {product.match}
                      </span>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-white font-bold mb-1">{product.name}</h3>
                      <p className="text-purple-300/60 text-sm mb-2">{product.seller}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-2xl font-bold">
                          {product.price}
                        </p>
                        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-purple-500/50 hover:scale-105 transition-transform">
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur rounded-2xl p-5 border border-cyan-500/20"
        >
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-bold mb-2">Pro Tips for Best Results</h4>
              <ul className="space-y-1 text-purple-300/80 text-sm">
                <li>• Good lighting improves accuracy</li>
                <li>• Keep product centered in frame</li>
                <li>• AI works best with clear images</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      <AIChatBot />
    </div>
  );
}
