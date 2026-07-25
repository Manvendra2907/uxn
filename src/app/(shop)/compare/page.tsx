'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import { useCompareStore } from '@/store/useCompareStore';
import { formatINR } from '@/lib/utils';
import { SlidersHorizontal, Trash2, ArrowRight, Check, X } from 'lucide-react';

export default function ComparePage() {
  const { items, removeFromCompare, clearCompare } = useCompareStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Compare Products ({items.length})
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Side-by-side feature comparison to help you choose the best item
            </p>
          </div>

          {items.length > 0 && (
            <button
              onClick={clearCompare}
              className="text-xs font-semibold text-rose-600 hover:underline"
            >
              Clear Comparison List
            </button>
          )}
        </div>

        {items.length > 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto p-6">
            <table className="w-full text-left text-xs border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-4 px-4 w-1/4 font-bold text-slate-500 uppercase">Features</th>
                  {items.map((prod) => (
                    <th key={prod.id} className="py-4 px-4 w-1/4 align-top">
                      <div className="space-y-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={prod.images[0]} alt="" className="w-20 h-20 object-cover rounded-xl border border-slate-200 mx-auto" />
                        <h4 className="font-bold text-slate-900 text-center line-clamp-2">{prod.title}</h4>
                        <span className="block text-center font-extrabold text-[#2874F0] text-sm">{formatINR(prod.price)}</span>
                        <button
                          onClick={() => removeFromCompare(prod.id)}
                          className="text-[10px] text-rose-500 hover:underline block mx-auto font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">Brand</td>
                  {items.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-center font-semibold">{p.brand}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">Rating</td>
                  {items.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-center font-bold text-emerald-600">{p.rating} ★ ({p.reviewCount})</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">COD Available</td>
                  {items.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-center font-bold">{p.codAvailable ? '✅ Yes' : '❌ No'}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">GST Rate</td>
                  {items.map((p) => (
                    <td key={p.id} className="py-3 px-4 text-center font-bold">{p.gstRate}%</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm my-8">
            <SlidersHorizontal className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-800">No items selected for comparison</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-6">
              Browse products and click compare to view specifications side by side.
            </p>
            <Link
              href="/products"
              className="bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-xs px-8 py-3.5 rounded-2xl shadow inline-flex items-center gap-2"
            >
              Browse Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
