'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import { ShieldCheck, Truck, Sparkles, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="bg-blue-50 text-[#2874F0] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              About DropKart India
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Empowering High-Converting Indian Dropshipping
            </h1>
          </div>

          <p>
            DropKart.in is India&apos;s leading high-performance e-commerce dropshipping platform. Founded to bring the viral, top-rated smart gadgets, home & kitchen tools, and automotive accessories directly to Indian consumers with reliable Cash on Delivery (COD) and 3-day express shipping.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2 mb-1">
                <Truck className="w-4 h-4 text-[#2874F0]" /> 20,000+ PIN Codes Covered
              </h3>
              <p className="text-slate-500">
                Direct integration with Shiprocket, Delhivery, and Blue Dart logistics networks for fast delivery.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <h3 className="font-extrabold text-slate-900 flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> 100% Quality Inspected
              </h3>
              <p className="text-slate-500">
                Every unit undergoes factory quality inspection before dispatch to minimize returns.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
