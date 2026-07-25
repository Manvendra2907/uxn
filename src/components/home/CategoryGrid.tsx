'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MOCK_CATEGORIES } from '@/lib/mockData';
import { ArrowRight } from 'lucide-react';

export default function CategoryGrid() {
  return (
    <section className="my-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Shop By Top Categories
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Curated viral product collections trending on Indian Social Media
          </p>
        </div>
        <Link
          href="/categories"
          className="text-xs font-bold text-[#2874F0] hover:underline flex items-center gap-1"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {MOCK_CATEGORIES.map((category) => (
          <motion.div
            key={category.id}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Link
              href={`/products?category=${category.slug}`}
              className="group relative h-48 rounded-2xl overflow-hidden block shadow-sm hover:shadow-lg transition-all border border-slate-200"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-4 flex flex-col justify-end">
                <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                  {category.name}
                </h3>
                <span className="text-[11px] text-slate-300 font-medium mt-0.5">
                  {category.itemCount}+ Products
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
