import { useNavigate } from "react-router";
import { ArrowLeft, Video, Plus, TrendingUp, DollarSign, Package, Eye } from "lucide-react";
import { AIChatBot } from "./AIChatBot";

const products = [
  {
    id: 1,
    name: "Summer Dress",
    price: "₹999",
    stock: 45,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=200&h=200&fit=crop",
  },
  {
    id: 2,
    name: "Cotton T-Shirt",
    price: "₹499",
    stock: 120,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop",
  },
  {
    id: 3,
    name: "Denim Jeans",
    price: "₹1,299",
    stock: 78,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=200&fit=crop",
  },
];

export function SellerDashboard() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-black flex flex-col overflow-y-auto">
      <div className="sticky top-0 bg-black z-10 px-6 py-4 border-b border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate("/login")}
            className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Seller Dashboard</h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-6">
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl flex flex-col items-center gap-3 hover:opacity-90 transition-opacity">
            <Video className="w-8 h-8" />
            <span className="font-semibold">Go Live</span>
          </button>
          <button className="bg-gray-900 text-white p-6 rounded-2xl flex flex-col items-center gap-3 hover:bg-gray-800 transition-colors">
            <Plus className="w-8 h-8" />
            <span className="font-semibold">Add Product</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-gray-900 p-5 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              <p className="text-gray-400 text-sm">Earnings</p>
            </div>
            <p className="text-white text-2xl font-bold">₹45,280</p>
            <p className="text-green-400 text-xs mt-1">+12% this month</p>
          </div>

          <div className="bg-gray-900 p-5 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-blue-400" />
              <p className="text-gray-400 text-sm">Orders</p>
            </div>
            <p className="text-white text-2xl font-bold">234</p>
            <p className="text-blue-400 text-xs mt-1">18 pending</p>
          </div>

          <div className="bg-gray-900 p-5 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-5 h-5 text-purple-400" />
              <p className="text-gray-400 text-sm">Views</p>
            </div>
            <p className="text-white text-2xl font-bold">12.5K</p>
            <p className="text-purple-400 text-xs mt-1">Last 7 days</p>
          </div>

          <div className="bg-gray-900 p-5 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-pink-400" />
              <p className="text-gray-400 text-sm">Growth</p>
            </div>
            <p className="text-white text-2xl font-bold">+24%</p>
            <p className="text-pink-400 text-xs mt-1">vs last month</p>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-xl font-bold">My Products</h2>
            <button className="text-purple-400 text-sm font-semibold">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-gray-900 p-4 rounded-2xl flex items-center gap-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-1">
                    {product.name}
                  </h3>
                  <p className="text-purple-400 font-bold mb-1">
                    {product.price}
                  </p>
                  <p className="text-gray-400 text-sm">
                    Stock: {product.stock} units
                  </p>
                </div>
                <button className="text-gray-400 hover:text-white">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 p-6 rounded-2xl">
          <h3 className="text-white font-bold mb-2">🎯 Pro Tip</h3>
          <p className="text-gray-300 text-sm">
            Go live during peak hours (6-9 PM) to maximize your reach and sales!
          </p>
        </div>
      </div>

      <AIChatBot />
    </div>
  );
}
