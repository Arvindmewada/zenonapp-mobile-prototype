import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { AIChatBot } from "./AIChatBot";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

export function CartScreen() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Summer Dress Collection",
      price: 999,
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=200&h=200&fit=crop",
      size: "M",
      quantity: 1,
    },
    {
      id: 2,
      name: "Cotton T-Shirt",
      price: 499,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop",
      size: "L",
      quantity: 2,
    },
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = 50;
  const discount = 200;
  const total = subtotal + shipping - discount;

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-black flex flex-col">
      <div className="sticky top-0 bg-black z-10 px-6 py-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Shopping Bag</h1>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center mb-4">
            <ShoppingBag className="w-12 h-12 text-gray-600" />
          </div>
          <h2 className="text-white text-xl font-bold mb-2">Your bag is empty</h2>
          <p className="text-gray-400 text-center mb-6">
            Add items to get started
          </p>
          <button
            onClick={() => navigate("/home")}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-2xl font-semibold"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-900 rounded-2xl p-4 flex gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-white font-semibold mb-1">
                          {item.name}
                        </h3>
                        <p className="text-gray-400 text-sm">Size: {item.size}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-purple-400 font-bold text-lg">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4 text-white" />
                        </button>
                        <span className="text-white font-semibold w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 bg-gray-900 rounded-2xl p-5">
              <h3 className="text-white font-semibold mb-4">Price Details</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-gray-400">
                  <span>Shipping</span>
                  <span>₹{shipping}</span>
                </div>
                <div className="flex items-center justify-between text-green-400">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
                <div className="border-t border-gray-800 pt-3 flex items-center justify-between text-white text-lg font-bold">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 p-4 rounded-2xl">
              <p className="text-white text-sm">
                🎉 You're saving ₹{discount} on this order!
              </p>
            </div>
          </div>

          <div className="bg-gray-900 border-t border-gray-800 px-6 py-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-gray-400 text-sm">Total Amount</p>
                <p className="text-white text-2xl font-bold">₹{total}</p>
              </div>
              <button
                onClick={() => navigate("/checkout")}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl font-semibold"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}

      <AIChatBot />
    </div>
  );
}
