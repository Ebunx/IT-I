"use client";

import React from 'react';

const SlidingCat = () => {
  return (
    <div className="fixed bottom-0 right-0 pointer-events-none z-50">
      <div className="sliding-cat">
        <span className="text-6xl">🐱</span>
      </div>
      <style jsx>{`
        @keyframes slideCat {
          0% {
            transform: translateX(100vw);
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateX(-100px);
            opacity: 0;
          }
        }

        .sliding-cat {
          animation: slideCat 8s linear infinite;
          font-size: 4rem;
          display: flex;
          align-items: center;
        }
      `}</style>
    </div>
  );
};

export default SlidingCat;
