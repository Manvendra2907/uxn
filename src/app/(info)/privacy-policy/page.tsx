'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Privacy Policy</h1>
          <p className="text-slate-500">Last updated: July 2026</p>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              When you visit or make a purchase on DropKart.in, we collect personal information necessary to fulfill your order, including your name, shipping address, mobile phone number, email address, and PIN code.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">2. How We Use Your Information</h2>
            <p>
              We use your contact details solely for order processing, logistics dispatch (via Shiprocket, Delhivery, Blue Dart), SMS tracking notifications, customer support, and fraud prevention following Indian OWASP guidelines.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">3. Payment Security & Data Protection</h2>
            <p>
              We do not store your Credit/Debit Card numbers or UPI passwords. All transactions are securely routed through PCI-DSS compliant payment gateways with 256-bit SSL encryption.
            </p>
          </section>
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
