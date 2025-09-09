"use client";

import { IoCloseOutline } from "react-icons/io5";
import { FaTrash } from "react-icons/fa";
import { LuShoppingCart, LuShoppingBag } from "react-icons/lu";
import { BsShop } from "react-icons/bs";
import { useUIStore } from "@/store/ui/ui-store";
import clsx from "clsx";
import { initialData } from "@/seed/seed";
import Image from "next/image";
import { QuantitySelector } from "@/components/product/quantity-selector/QuantitySelector";
import { useState } from "react";
import Link from "next/link";

export const CartModal = () =>{

    const [expandedItems, setExpandedItems] = useState<string[]>([]);

  // Datos falsos para mostrar - cambia esto por un array vacío para probar el estado vacío
   const cartItems: typeof initialData.products = [
    initialData.products[0]
   ];

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * 3), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    const isCartOpen = useUIStore(state=> state.isCartOpen);
    const closeCart = useUIStore(state=> state.closeCart);

    const toggleDescription = (itemSlug: string) => {
    setExpandedItems(prev => 
        prev.includes(itemSlug) 
        ? prev.filter(slug => slug !== itemSlug)
        : [...prev, itemSlug]
    );
    };

    const truncateText = (text: string, maxLength: number = 60) => {
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
    };

    // Verificar si el carrito está vacío
    const isCartEmpty = cartItems.length === 0;
    
  return (
    <div>
        {/* Overlay */}
        {isCartOpen &&(
                <div className="fixed top-0 left-0 w-screen h-screen z-[60] bg-black/30"></div>
            )
        }
        
        {/* Backdrop */}
        {isCartOpen &&(
            <div onClick={closeCart} className="fixed top-0 left-0 w-screen h-screen z-[60] backdrop-filter backdrop-blur-sm"></div>
        )}

      {/* Shopping Cart */}
      <div className={
        clsx(
            "fixed right-0 top-0 bottom-0 w-[450px] bg-white/95 backdrop-blur-lg z-[70] shadow-2xl border-l border-gray-100/50 rounded-l-2xl transform transition-all duration-300 flex flex-col",
            {
                "translate-x-full": !isCartOpen
            }
        )
      }>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <LuShoppingCart className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Shopping Cart
              </h2>
              <p className="text-sm text-gray-500">
                {isCartEmpty ? "Your cart is empty" : `${cartItems.length} items`}
              </p>
            </div>
          </div>
          <IoCloseOutline
            size={32}
            className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
            onClick={()=>{closeCart()}}
          />
        </div>

        {/* Cart Content */}
        {isCartEmpty ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <LuShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Your cart is empty</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Looks like you haven't added any AI agents to your cart yet. 
              Discover our amazing collection of AI solutions!
            </p>

            <div className="space-y-3 w-full">
              <button 
                onClick={() => closeCart()}
                className="w-full bg-gradient-to-r from-lime-400 to-emerald-500 hover:from-lime-500 hover:to-emerald-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-lime-400/25 transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
              >
                <BsShop className="w-5 h-5" />
                <span>Start Shopping</span>
              </button>

              <Link 
                href="/categories"
                onClick={() => closeCart()}
                className="w-full bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Browse Categories</span>
              </Link>
            </div>

            {/* Popular Items Suggestion */}
            <div className="mt-8 w-full">
              <p className="text-sm text-gray-400 mb-4">Popular AI Agents:</p>
              <div className="space-y-2">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-100 to-pink-200 rounded-lg flex items-center justify-center">
                    <span className="text-pink-600 text-xs font-bold">IG</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Instagram Growth Agent</p>
                    <p className="text-xs text-gray-500">$29.99</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 text-xs font-bold">WA</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">WhatsApp Chatbot Pro</p>
                    <p className="text-xs text-gray-500">$49.99</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Cart Items - Scrollable */
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.map((item) => {
                const isExpanded = expandedItems.includes(item.slug);
                const shouldShowButton = item.description.length > 60;

                  return(
                    <div key={item.slug} className="bg-gray-50/50 rounded-xl p-4 border border-indigo-600 hover:shadow-md transition-all duration-200">
                      <div className="flex items-start space-x-4">
                        {/* Product Image */}
                        <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                          <Image
                            src={`/products/${item.images[0]}`}
                            width={100}
                            height={100}
                            alt={item.title}
                            className="rounded"
                          />
                        </div>
                        
                        {/* Product Info */}
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>

                          <p className="text-sm text-gray-500 mb-2">
                            {isExpanded ? item.description : truncateText(item.description)}
                            {shouldShowButton && (
                                <button 
                                onClick={() => toggleDescription(item.slug)}
                                className="text-indigo-400 hover:text-lime-700 ml-1 font-medium"
                                >
                                {isExpanded ? 'Leer menos' : 'Leer más'}
                                </button>
                            )}
                            </p>
        
                          <span className="inline-block px-2 py-1 bg-indigo-400 text-black text-xs rounded-md font-medium">
                            {item.type}
                          </span>
                        </div>
                      </div>
        
                      {/* Quantity and Price Controls */}
                      <div className="flex items-center justify-between mt-4">
                        <QuantitySelector quantity={3}/>
        
                        <div className="flex items-center space-x-3">
                          <span className="font-bold text-lg text-gray-800">
                            ${(item.price * 3).toFixed(2)}
                          </span>
                          <button className="w-8 h-8 rounded-lg bg-red-100 hover:bg-red-200 flex items-center justify-center transition-colors">
                            <FaTrash className="w-3 h-3 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
              })}
            </div>

            {/* Total Section */}
            <div className="border-t border-gray-100 p-6">
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (10%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-800">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="w-full flex justify-center text-center">
                <Link  href='./checkout/address' onClick={()=>{closeCart()}} className="w-full bg-gradient-to-r from-indigo-600 to-black text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-lime-400/25 transition-all duration-300 transform hover:scale-[1.02]">
                    Ir a pagar
                </Link>
              </div>

              {/* Continue Shopping */}
              <button onClick={()=>{closeCart()}} className="w-full mt-3 text-gray-600 hover:text-gray-800 py-2 font-medium transition-colors">
                Continua comprando
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};