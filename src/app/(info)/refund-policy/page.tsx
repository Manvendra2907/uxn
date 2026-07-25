'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Refund & Cancellation Policy</h1>
          <p className="text-slate-500">Last updated: July 2026</p>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">7-Day Replacement & Return Guarantee</h2>
            <p>
              We offer a 7-day hassle-free replacement policy for damaged, defective, or incorrect products. If you receive a damaged item during COD delivery, simply inform us on WhatsApp with an unboxing photo/video within 48 hours.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Refund Processing</h2>
            <p>
              Once your returned item is verified, refunds for prepaid orders (UPI/Card) will be credited to your original payment account within 3-5 business days. For COD orders, refunds are issued via UPI bank transfer.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
