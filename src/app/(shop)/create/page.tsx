"use client";

import React, { useState, useEffect } from 'react';
import { Check, Trash2, ShoppingCart, Droplet, Sparkles } from 'lucide-react';

// Tipos
interface Ingredient {
  id: string;
  name: string;
  color: string;
  maxAmount: number;
  available: number;
  price: number;
}

interface SelectedIngredient {
  id: string;
  name: string;
  color: string;
  amount: number;
  price: number;
}

export default function () {
  // Datos ficticios de ingredientes - colores más vívidos y opacos
  const [ingredients] = useState<Ingredient[]>([
    { id: '1', name: 'Vodka', color: '#e8e8e8', maxAmount: 3, available: 50, price: 5 },
    { id: '2', name: 'Ron Blanco', color: '#f5f5f5', maxAmount: 3, available: 45, price: 6 },
    { id: '3', name: 'Jugo de Naranja', color: '#ffa500', maxAmount: 5, available: 100, price: 2 },
    { id: '4', name: 'Granadina', color: '#dc143c', maxAmount: 2, available: 30, price: 3 },
    { id: '5', name: 'Blue Curaçao', color: '#007bff', maxAmount: 2, available: 25, price: 4 },
    { id: '6', name: 'Jugo de Limón', color: '#ffff64', maxAmount: 3, available: 80, price: 2 },
    { id: '7', name: 'Crema de Coco', color: '#fffff0', maxAmount: 3, available: 35, price: 4 },
    { id: '8', name: 'Whisky', color: '#8b4513', maxAmount: 3, available: 40, price: 8 },
    { id: '9', name: 'Tequila', color: '#fff8dc', maxAmount: 3, available: 38, price: 7 },
    { id: '10', name: 'Sprite', color: '#f0f0f0', maxAmount: 5, available: 120, price: 1 }
  ]);

  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);
  const [animatingIngredient, setAnimatingIngredient] = useState<string | null>(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [bubbles, setBubbles] = useState<number[]>([]);
  const maxGlassCapacity = 6;

  // Calcular precio total
  useEffect(() => {
    const total = selectedIngredients.reduce((sum, ing) => sum + (ing.price * ing.amount), 0);
    setTotalPrice(total);
  }, [selectedIngredients]);

  // Generar burbujas aleatorias
  useEffect(() => {
    if (selectedIngredients.length > 0) {
      const interval = setInterval(() => {
        setBubbles(prev => [...prev, Math.random()]);
        setTimeout(() => {
          setBubbles(prev => prev.slice(1));
        }, 3000);
      }, 800);
      return () => clearInterval(interval);
    }
  }, [selectedIngredients.length]);

  const handleIngredientToggle = (ingredient: Ingredient, checked: boolean) => {
    if (checked) {
      const currentTotal = selectedIngredients.reduce((sum, ing) => sum + ing.amount, 0);
      
      if (currentTotal >= maxGlassCapacity) {
        alert('¡El vaso está lleno! Máximo 10 unidades en total.');
        return;
      }

      setAnimatingIngredient(ingredient.id);
      
      setTimeout(() => {
        const existing = selectedIngredients.find(ing => ing.id === ingredient.id);
        
        if (existing) {
          if (existing.amount < ingredient.maxAmount) {
            setSelectedIngredients(prev =>
              prev.map(ing =>
                ing.id === ingredient.id
                  ? { ...ing, amount: ing.amount + 1 }
                  : ing
              )
            );
          }
        } else {
          setSelectedIngredients(prev => [...prev, {
            id: ingredient.id,
            name: ingredient.name,
            color: ingredient.color,
            amount: 1,
            price: ingredient.price
          }]);
        }
        setAnimatingIngredient(null);
      }, 500);
    } else {
      setSelectedIngredients(prev => prev.filter(ing => ing.id !== ingredient.id));
    }
  };

  const clearGlass = () => {
    setSelectedIngredients([]);
    setBubbles([]);
  };

  const addToCart = () => {
    if (selectedIngredients.length === 0) {
      alert('¡Añade ingredientes primero!');
      return;
    }
    
    const cocktailName = selectedIngredients.map(ing => ing.name).join(' + ');
    alert(`¡Añadido al carrito!\n\nCóctel: ${cocktailName}\nPrecio total: $${totalPrice}`);
    clearGlass();
  };

  const currentVolume = selectedIngredients.reduce((sum, ing) => sum + ing.amount, 0);
  const volumePercentage = (currentVolume / maxGlassCapacity) * 100;

  // Calcular la altura total de los líquidos
  const totalHeight = selectedIngredients.reduce((sum, ing) => sum + ing.amount, 0);

  return (
    <div className="min-h-screen p-8 -mt-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
            <Sparkles className="text-yellow-400 animate-pulse" />
            Crea tu Cóctel Perfecto
            <Sparkles className="text-yellow-400 animate-pulse" />
          </h1>
          <p className="text-blue-200 text-lg">Selecciona los ingredientes y crea tu bebida personalizada</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Panel Izquierdo - Ingredientes */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl h-[600px] w-[400px]">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Droplet className="text-cyan-400" />
              Ingredientes
            </h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {ingredients.map((ingredient) => {
                const selected = selectedIngredients.find(ing => ing.id === ingredient.id);
                const isSelected = !!selected;
                const currentAmount = selected?.amount || 0;
                
                return (
                  <div
                    key={ingredient.id}
                    className={`bg-white/5 rounded-xl w-[310px] m-3 p-4 transition-all duration-300 ${
                      isSelected ? 'ring-2 ring-cyan-400 bg-white/10 shadow-lg' : 'hover:bg-white/10'
                    }`}
                  >
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleIngredientToggle(ingredient, e.target.checked)}
                        disabled={currentVolume >= maxGlassCapacity && !isSelected}
                        className="sr-only"
                      />
                      <div className={`w-6 h-6 rounded-md border-2 mr-3 flex items-center justify-center transition-all ${
                        isSelected ? 'bg-cyan-400 border-cyan-400' : 'border-gray-400 hover:border-cyan-300'
                      }`}>
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded-full border-2 border-white/50 shadow-sm"
                            style={{ backgroundColor: ingredient.color }}
                          />
                          <span className="text-white font-medium">{ingredient.name}</span>
                        </div>
                        <div className="text-xs text-gray-300 mt-1">
                          ${ingredient.price} | Disponible: {ingredient.available}ml
                          {isSelected && (
                            <span className="ml-2 text-cyan-400 font-semibold">
                              ({currentAmount}/{ingredient.maxAmount} añadidos)
                            </span>
                          )}
                        </div>
                      </div>
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Centro - Vaso */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative">
              {/* Animación de líquido cayendo */}
              {animatingIngredient && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-20">
                  <div
                    className="w-3 rounded-full"
                    style={{
                      height: '120px',
                      backgroundColor: ingredients.find(i => i.id === animatingIngredient)?.color,
                      animation: 'pour 0.5s ease-in-out',
                      opacity: 0.8
                    }}
                  />
                </div>
              )}

              {/* Vaso */}
              <div className="relative w-48 h-64 mx-auto">
                {/* Contenedor del vaso con borde */}
                <div 
                  className="absolute inset-0 rounded-b-3xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(to bottom, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
                    border: '3px solid rgba(255,255,255,0.4)',
                    boxShadow: '0 0 30px rgba(0,0,0,0.3), inset 0 0 20px rgba(255,255,255,0.1)'
                  }}
                >
                  {/* Contenedor de líquidos */}
                  <div className="absolute bottom-0 left-0 right-0 w-full">
                    {selectedIngredients.map((ingredient, index) => {
                      // Calcular la altura de cada capa
                      const heightInPixels = (ingredient.amount / maxGlassCapacity) * 256; // 256px es la altura del vaso
                      
                      // Calcular la posición desde abajo
                      const bottomPosition = selectedIngredients
                        .slice(0, index)
                        .reduce((sum, ing) => sum + (ing.amount / maxGlassCapacity) * 256, 0);
                      
                      return (
                        <div
                          key={`${ingredient.id}-${index}`}
                          className="absolute left-0 right-0 w-full transition-all duration-700 ease-out"
                          style={{
                            backgroundColor: ingredient.color,
                            height: `${heightInPixels}px`,
                            bottom: `${bottomPosition}px`,
                            opacity: 0.9,
                            borderTop: index > 0 ? '1px solid rgba(255,255,255,0.2)' : 'none',
                            filter: 'brightness(1.1)',
                            mixBlendMode: 'normal'
                          }}
                        >
                          {/* Efecto de ondas en la superficie del líquido */}
                          <div 
                            className="absolute top-0 left-0 right-0 h-2 bg-white/10"
                            style={{
                              animation: 'wave 2s infinite ease-in-out'
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Burbujas */}
                  {bubbles.map((bubble, i) => (
                    <div
                      key={`bubble-${i}`}
                      className="absolute bg-white/40 rounded-full"
                      style={{
                        width: '6px',
                        height: '6px',
                        left: `${20 + bubble * 60}%`,
                        bottom: '10px',
                        animation: `bubble ${2 + bubble}s ease-in-out`
                      }}
                    />
                  ))}

                  {/* Reflejos del vaso */}
                  <div className="absolute top-4 left-4 w-8 h-20 bg-white/20 rounded-full blur-xl" />
                  <div className="absolute top-8 right-6 w-4 h-12 bg-white/15 rounded-full blur-lg" />
                </div>
              </div>

              {/* Indicador de capacidad */}
              <div className="mt-6 w-48 mx-auto">
                <div className="bg-white/10 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                  <div
                    className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full transition-all duration-500 shadow-lg"
                    style={{ width: `${volumePercentage}%` }}
                  />
                </div>
                <p className="text-center text-white/80 text-sm mt-2 font-medium">
                  {currentVolume}/{maxGlassCapacity} unidades
                </p>
              </div>
            </div>
          </div>

          {/* Panel Derecho - Resumen y Acciones */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-4">Tu Cóctel</h2>
            
            {/* Lista de ingredientes seleccionados */}
            <div className="bg-black/20 rounded-xl p-4 mb-4 min-h-[200px]">
              {selectedIngredients.length === 0 ? (
                <p className="text-gray-400 text-center py-8">
                  No hay ingredientes seleccionados
                </p>
              ) : (
                <div className="space-y-2">
                  {selectedIngredients.map((ingredient) => (
                    <div key={ingredient.id} className="flex items-center justify-between text-white bg-white/5 rounded-lg p-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full border border-white/30"
                          style={{ backgroundColor: ingredient.color }}
                        />
                        <span className="text-sm font-medium">{ingredient.name}</span>
                      </div>
                      <span className="text-sm text-cyan-300">
                        {ingredient.amount}x ${ingredient.price}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Precio total */}
            <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl p-4 mb-6 border border-cyan-500/30">
              <div className="flex justify-between items-center text-white">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-2xl font-bold text-cyan-400">
                  ${totalPrice}
                </span>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="space-y-3">
              <button
                onClick={clearGlass}
                className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-300 font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 border border-red-500/30 hover:scale-105"
              >
                <Trash2 className="w-5 h-5" />
                Limpiar Vaso
              </button>
              
              <button
                onClick={addToCart}
                disabled={selectedIngredients.length === 0}
                className={`w-full font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                  selectedIngredients.length === 0
                    ? 'bg-gray-500/20 text-gray-400 cursor-not-allowed border border-gray-500/30'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                Añadir al Carrito
              </button>
            </div>

            {/* Instrucciones */}
            <div className="mt-6 p-4 bg-white/5 rounded-xl">
              <p className="text-xs text-gray-300 leading-relaxed">
                <span className="font-semibold text-cyan-400">Instrucciones:</span><br/>
                • Selecciona ingredientes del panel izquierdo<br/>
                • Cada ingrediente tiene un límite máximo<br/>
                • El vaso tiene capacidad para 10 unidades<br/>
                • Observa cómo se llena el vaso con colores únicos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Estilos para animaciones */}
      <style>{`
        @keyframes pour {
          from {
            transform: translateX(-50%) translateY(-100px);
            opacity: 0;
          }
          to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
          }
        }

        @keyframes bubble {
          0% {
            transform: translateY(0) scale(0);
            opacity: 0;
          }
          10% {
            transform: translateY(-10px) scale(1);
            opacity: 1;
          }
          90% {
            transform: translateY(-200px) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-210px) scale(0);
            opacity: 0;
          }
        }

        @keyframes wave {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-10px);
          }
        }
      `}</style>
    </div>
  );
};
