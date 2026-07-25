'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Shipping & Logistics Policy</h1>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Delivery Timelines Across India</h2>
            <p>
              All orders are dispatched within 24 hours from our Indian fulfillment centers. Estimated delivery timelines:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Metros & Tier 1 Cities (Delhi, Mumbai, Bengaluru, Hyderabad): 2-3 Business Days</li>
              <li>Rest of India: 3-5 Business Days</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Courier Partners</h2>
            <p>
              We partner with Shiprocket, Delhivery Express, Blue Dart, Xpressbees, and India Post Speed Post to provide full coverage across 20,000+ PIN codes.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
