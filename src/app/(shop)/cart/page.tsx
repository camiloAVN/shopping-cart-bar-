"use client";

import { IoCloseOutline } from "react-icons/io5";
import { FaAngleLeft } from "react-icons/fa";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function () {
  // Datos falsos para mostrar
  const cartItems = [
    {
      id: 1,
      name: "Instagram Growth Agent",
      description: "AI agent for automatic Instagram management",
      price: 29.99,
      quantity: 2,
      image: "/api/placeholder/80/80",
      category: "Social Media"
    },
    {
      id: 2,
      name: "WhatsApp Chatbot Pro",
      description: "Advanced customer service automation",
      price: 49.99,
      quantity: 1,
      image: "/api/placeholder/80/80", 
      category: "Customer Service"
    },
    {
      id: 3,
      name: "Gmail Auto-Responder",
      description: "Smart email management system",
      price: 19.99,
      quantity: 3,
      image: "/api/placeholder/80/80",
      category: "Productivity"
    }
  ];

  const router = useRouter();
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-emerald-900 z-[70] flex flex-col">
      
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-lg border-b border-gray-100/50 px-4 py-4 safe-area-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button onClick={() => router.back()} className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <FaAngleLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Shopping Cart
              </h1>
              <p className="text-sm text-gray-500">{cartItems.length} items</p>
            </div>
          </div>
          
          <button 
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            onClick={() => router.back()}
          >
            <IoCloseOutline className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Cart Items - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="bg-white/95 backdrop-blur-lg rounded-2xl p-4 border border-gray-100/50 shadow-lg">
            <div className="flex items-start space-x-4">
              {/* Product Image */}
              <div className="w-20 h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-gray-500 text-sm font-medium">AI</span>
              </div>
              
              {/* Product Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 mb-1 text-lg">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{item.description}</p>
                <span className="inline-block px-3 py-1 bg-lime-100 text-lime-700 text-xs rounded-lg font-medium">
                  {item.category}
                </span>
              </div>
            </div>

            {/* Quantity and Price Controls */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-4">
                <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                  <FaMinus className="w-4 h-4 text-gray-600" />
                </button>
                <span className="w-12 text-center font-semibold text-lg">{item.quantity}</span>
                <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                  <FaPlus className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <span className="font-bold text-xl text-gray-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button className="w-10 h-10 rounded-xl bg-red-100 hover:bg-red-200 flex items-center justify-center transition-colors">
                  <FaTrash className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Total Section - Fixed Bottom */}
      <div className="bg-white/95 backdrop-blur-lg border-t border-gray-100/50 px-4 py-6 safe-area-bottom">
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-gray-600 text-lg">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600 text-lg">
            <span>Tax (10%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-200 pt-3 flex justify-between text-2xl font-bold text-gray-800">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button className="w-full bg-gradient-to-r from-lime-400 to-emerald-500 hover:from-lime-500 hover:to-emerald-600 text-white py-5 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-lime-400/25 transition-all duration-300 transform active:scale-95 mb-3">
          Proceed to Checkout
        </button>

        {/* Continue Shopping */}
        <button className="w-full text-gray-600 hover:text-gray-800 py-3 font-medium transition-colors text-lg">
          Continue Shopping
        </button>
      </div>
    </div>
  );
};