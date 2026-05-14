import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Heart, Share2, ShoppingCart, Star } from "lucide-react";
import { AIChatBot } from "./AIChatBot";

export function ProductDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  const sizes = ["XS", "S", "M", "L", "XL"];

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-black flex flex-col overflow-y-auto">
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=600&fit=crop"
          alt="Product"
          className="w-full aspect-square object-cover"
        />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-black/50 backdrop-blur rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-black/50 backdrop-blur rounded-full flex items-center justify-center">
              <Share2 className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 bg-black/50 backdrop-blur rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`flex-1 h-1 rounded-full ${i === 1 ? "bg-white" : "bg-white/30"}`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 bg-black px-6 py-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-2">
              Summer Dress Collection
            </h1>
            <p className="text-gray-400 text-sm mb-3">
              Floral print cotton blend dress
            </p>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-600"}`}
                  />
                ))}
              </div>
              <span className="text-gray-400 text-sm">4.5 (124 reviews)</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-gray-500 line-through text-sm">₹1,999</p>
            <p className="text-purple-400 text-3xl font-bold">₹999</p>
            <p className="text-green-400 text-sm">50% OFF</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3">Select Size</h3>
          <div className="flex gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-12 h-12 rounded-xl border-2 transition-all ${
                  selectedSize === size
                    ? "bg-purple-500 border-purple-500 text-white"
                    : "bg-gray-900 border-gray-800 text-gray-400"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3">Quantity</h3>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 bg-gray-900 rounded-xl text-white text-xl"
            >
              -
            </button>
            <span className="text-white text-xl font-semibold w-8 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 bg-gray-900 rounded-xl text-white text-xl"
            >
              +
            </button>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3">Description</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Beautiful summer dress made from premium cotton blend fabric.
            Features a stunning floral print perfect for casual outings or
            special occasions. Lightweight and breathable for all-day comfort.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3">Features</h3>
          <ul className="space-y-2">
            {[
              "100% Cotton blend",
              "Machine washable",
              "Lightweight & breathable",
              "Perfect fit guarantee",
            ].map((feature, i) => (
              <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-gray-900 border-t border-gray-800 px-6 py-4">
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/cart")}
            className="flex-1 bg-gray-800 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
          <button
            onClick={() => navigate("/checkout")}
            className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-2xl font-semibold"
          >
            Buy Now
          </button>
        </div>
      </div>

      <AIChatBot />
    </div>
  );
}
