"use client";

import { QuantitySelector } from "@/components/product/quantity-selector/QuantitySelector";
import { BtnAdd } from "@/components/ui/btn-add/BtnAdd";
import { Product } from "@/interfaces"
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Props{
    product: Product;
}

export const ProductGridItem = ({product}: Props) => {

    const [quantity, setQuantity] = useState(1);

    return (
        <div className="relative bg-black/60 border-2 border-blue-500 rounded-lg p-6 shadow-[0_0_20px_#3b82f6]  overflow-hidden">
            
            
            {/* Layout horizontal - Mobile first */}
            <div className="flex flex-col sm:flex-row min-h-[320px] sm:min-h-[280px]">
                
                {/* Imagen del producto - 40% en desktop */}
                <div className="relative w-full sm:w-2/5 flex-shrink-0 min-h-[200px] sm:min-h-full">
                    <Link href={`/product/${product.slug}`} className="block relative h-full overflow-hidden">
                        <Image
                            src={`/products/${product.images[0]}`}
                            alt={product.title}
                            className="w-full h-full object-cover transition-transform duration-300"
                            width={400}
                            height={320}
                        />
                        {/* Overlay con efecto holográfico */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-transparent to-transparent"></div>
                        
                        {/* Líneas de escaneo decorativas */}
                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
                            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
                        </div>
                    </Link>
                </div>

                {/* Panel de información - 60% en desktop */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                    
                    {/* Header con título y precio */}
                    <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <Link 
                                href={`/product/${product.slug}`}
                                className="text-white/90 active:text-cyan-400 font-medium text-xl sm:text-2xl leading-tight transition-colors duration-300 flex-1"
                            >
                                {product.title}
                            </Link>
                            
                            {/* Precio futurista */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg px-4 py-2 self-start mt-5">
                                <span className="text-cyan-400 font-mono text-xl sm:text-2xl font-bold">
                                    ${product.price}
                                </span>
                            </div>
                        </div>

                        {/* Estadísticas del producto */}
                        <div className="bg-slate-800/30 border-2 border-slate-600/50 rounded-lg p-4 text-gray-400">
                            <span>Ingredientes:</span>
                            <p className="mt-2">{product.description}</p>
                          
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="bg-slate-800/30 border border-slate-600/30 rounded-lg p-2 text-center">
                                <div className="text-cyan-400 text-sm font-mono uppercase tracking-wide mb-2">Rating</div>
                                <div className="text-white font-bold text-xl">4.8</div>
                            </div>
                            <div className="bg-slate-800/30 border border-slate-600/30 rounded-lg p-2 text-center">
                                <div className="text-cyan-400 text-sm font-mono uppercase tracking-wide mb-2">Stock</div>
                                <div className="text-green-400 font-bold text-xl">12</div>
                            </div>
                            <div className="bg-slate-800/30 border border-slate-600/30 rounded-lg p-2 text-center">
                                <div className="text-cyan-400 text-sm font-mono uppercase tracking-wide mb-2">ABV</div>
                                <div className="text-orange-400 font-bold text-xl">40%</div>
                            </div>
                        </div>
                    </div>

                    {/* Controles inferiores */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 pt-6 border-t border-slate-700/50">
                        
                        {/* Selector de cantidad */}
                        <QuantitySelector quantity={3}/>

                        {/* Botón agregar */}
                        <BtnAdd/>

                    </div>
                </div>
            </div>

            {/* Líneas decorativas futuristas - solo en desktop */}
            <div className="hidden sm:block absolute top-0 left-[40%] w-px h-full bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent"></div>
            
            {/* Indicador de estado */}
            <div className="absolute top-4 right-4 flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-mono">DISPONIBLE</span>
            </div>

            {/* Borde animado sutil */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-10 -z-10 blur-sm"></div>
        </div>
    )
}