'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import { MOCK_CATEGORIES } from '@/lib/mockData';
import { ArrowRight, Grid } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <div className="flex items-center gap-3 pb-6 border-b border-slate-200 mb-8">
          <div className="p-2.5 bg-blue-50 text-[#2874F0] rounded-xl">
            <Grid className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              All Product Categories
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Browse top trending dropship collections in India
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="group relative h-64 rounded-3xl overflow-hidden block shadow-sm hover:shadow-xl transition-all border border-slate-200"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-6 flex flex-col justify-end">
                <h2 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {category.name}
                </h2>
                <div className="flex items-center justify-between text-xs text-slate-300 mt-1">
                  <span>{category.itemCount}+ Products Available</span>
                  <span className="text-amber-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
