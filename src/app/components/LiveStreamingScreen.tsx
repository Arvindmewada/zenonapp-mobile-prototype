import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Heart, MessageCircle, Share2, Send } from "lucide-react";
import { AIChatBot } from "./AIChatBot";

const chatMessages = [
  { id: 1, user: "Sarah", message: "Love this color! 😍" },
  { id: 2, user: "Mike", message: "What's the price?" },
  { id: 3, user: "Emma", message: "Can you show the back?" },
  { id: 4, user: "John", message: "Ordered! Thanks!" },
];

export function LiveStreamingScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-black relative">
      <img
        src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=900&fit=crop"
        alt="Live Stream"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />

      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
        <button
          onClick={() => navigate("/home")}
          className="w-10 h-10 bg-black/50 backdrop-blur rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="flex items-center gap-3">
          <span className="bg-red-500 text-white text-sm px-4 py-1.5 rounded-full font-semibold flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            LIVE
          </span>
          <span className="bg-black/50 backdrop-blur text-white text-sm px-4 py-1.5 rounded-full">
            👁️ 2.3K
          </span>
        </div>
      </div>

      <div className="absolute right-4 top-1/3 flex flex-col gap-6">
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="flex flex-col items-center gap-1"
        >
          <div className="w-14 h-14 bg-gray-900/80 backdrop-blur rounded-full flex items-center justify-center">
            <Heart
              className={`w-7 h-7 ${isLiked ? "fill-red-500 text-red-500" : "text-white"}`}
            />
          </div>
          <span className="text-white text-sm font-semibold">12.3K</span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <div className="w-14 h-14 bg-gray-900/80 backdrop-blur rounded-full flex items-center justify-center">
            <MessageCircle className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-sm font-semibold">234</span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <div className="w-14 h-14 bg-gray-900/80 backdrop-blur rounded-full flex items-center justify-center">
            <Share2 className="w-7 h-7 text-white" />
          </div>
          <span className="text-white text-sm font-semibold">Share</span>
        </button>
      </div>

      <div className="absolute left-4 right-24 bottom-32">
        <div className="space-y-2 mb-4">
          {chatMessages.slice(-3).map((chat) => (
            <div
              key={chat.id}
              className="bg-black/50 backdrop-blur px-3 py-2 rounded-lg max-w-[80%]"
            >
              <p className="text-purple-400 text-sm font-semibold">
                {chat.user}
              </p>
              <p className="text-white text-sm">{chat.message}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 bg-gray-900/80 backdrop-blur text-white px-4 py-3 rounded-full border border-gray-700 focus:border-purple-500 outline-none"
          />
          <button className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 right-4 bg-gray-900/90 backdrop-blur rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div
            className="flex-1 cursor-pointer"
            onClick={() => navigate("/product/1")}
          >
            <h3 className="text-white font-semibold mb-1">
              Summer Dress Collection
            </h3>
            <p className="text-gray-400 text-sm mb-2">
              Floral print, Cotton blend
            </p>
            <p className="text-purple-400 text-2xl font-bold">₹999</p>
          </div>
          <button
            onClick={() => navigate("/checkout")}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Buy Now
          </button>
        </div>
      </div>

      <AIChatBot />
    </div>
  );
}
