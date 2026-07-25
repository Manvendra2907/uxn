'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, ShieldCheck, Truck, Star } from 'lucide-react';
import { MOCK_BANNERS } from '@/lib/mockData';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % MOCK_BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % MOCK_BANNERS.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + MOCK_BANNERS.length) % MOCK_BANNERS.length);
  };

  const banner = MOCK_BANNERS[currentSlide];

  return (
    <div className="relative bg-slate-900 rounded-3xl overflow-hidden shadow-2xl text-white my-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={banner.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
          className={`relative min-h-[380px] sm:min-h-[440px] flex items-center bg-gradient-to-r ${banner.bgGradient} p-8 sm:p-12`}
        >
          {/* Background Image Overlay */}
          <div className="absolute inset-0 opacity-25 mix-blend-overlay">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
          </div>

          {/* Banner Content */}
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold px-3.5 py-1.5 rounded-full mb-4 backdrop-blur-md">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>INDIAN DROPSHIP SPECIAL DEAL</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4">
              {banner.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-200 mb-8 leading-relaxed">
              {banner.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={banner.ctaLink}
                className="bg-[#2874F0] hover:bg-blue-700 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>{banner.ctaText}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center gap-4 text-xs text-slate-300 font-medium">
                <span className="flex items-center gap-1">
                  <Truck className="w-4 h-4 text-amber-400" /> Free Shipping
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> COD Available
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Navigation Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-md transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-md transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {MOCK_BANNERS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2.5 rounded-full transition-all ${
              currentSlide === idx ? 'w-8 bg-[#2874F0]' : 'w-2.5 bg-white/40'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
