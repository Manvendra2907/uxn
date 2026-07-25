'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Zap, Clock, Flame } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/types';

interface FlashSaleTimerProps {
  products: Product[];
}

export default function FlashSaleTimer({ products }: FlashSaleTimerProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 19 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashProducts = products.filter((p) => p.isFlashSale);

  return (
    <section className="my-12 bg-gradient-to-r from-rose-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500 text-slate-950 rounded-2xl animate-bounce">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-white tracking-tight">TODAY&apos;S FLASH SALE</h2>
              <span className="bg-rose-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Flame className="w-3 h-3 fill-current" /> HOT
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Limited Stock Dropships! Prices return to normal once timer ends.
            </p>
          </div>
        </div>

        {/* Countdown Timer Display */}
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl">
          <Clock className="w-4 h-4 text-amber-400" />
          <span className="text-xs text-slate-300 font-semibold mr-1">Ends In:</span>
          <div className="flex items-center gap-1 font-mono font-bold text-sm">
            <span className="bg-amber-500 text-slate-950 px-2 py-1 rounded-lg">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span>:</span>
            <span className="bg-amber-500 text-slate-950 px-2 py-1 rounded-lg">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span>:</span>
            <span className="bg-amber-500 text-slate-950 px-2 py-1 rounded-lg">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {flashProducts.map((prod) => (
          <div key={prod.id} className="relative">
            <ProductCard product={prod} />
            {/* Limited Stock claim bar */}
            <div className="mt-2 bg-slate-800/80 backdrop-blur-md p-2 rounded-xl border border-slate-700">
              <div className="flex justify-between text-[11px] font-semibold mb-1">
                <span className="text-amber-400">🔥 84% Claimed</span>
                <span className="text-slate-400">Only {prod.stock} Left</span>
              </div>
              <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-rose-500 h-full w-[84%]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
