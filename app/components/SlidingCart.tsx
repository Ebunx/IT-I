"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const SlidingCart = () => {
  const { cart } = useCart();
  const [showSlide, setShowSlide] = useState(false);

  useEffect(() => {
    if (cart.length > 0) {
      setShowSlide(true);
      const timer = setTimeout(() => setShowSlide(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [cart]);

  if (!showSlide || cart.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-0 pointer-events-none z-50">
      <div className="sliding-cart">
        <div className="bg-blue-600 text-white rounded-l-lg shadow-2xl px-6 py-4 flex items-center gap-4 max-w-xs">
          <div className="flex-shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293a1 1 0 00.117 1.497A6 6 0 0012 21c1.657 0 3.157-.45 4.472-1.236" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold">Item added to cart!</p>
            <p className="text-xs text-blue-100">{cart.length} item(s) in cart</p>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes slideCart {
          0% {
            transform: translateX(400px);
            opacity: 1;
          }
          95% {
            opacity: 1;
          }
          100% {
            transform: translateX(-20px);
            opacity: 0;
          }
        }

        .sliding-cart {
          animation: slideCart 5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

export default SlidingCart;
