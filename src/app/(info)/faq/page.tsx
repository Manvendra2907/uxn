'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is Cash on Delivery (COD) available for my area?',
      a: 'Yes! We support Cash on Delivery across 20,000+ Indian PIN codes. You can verify your PIN code on any product page before ordering.'
    },
    {
      q: 'How do I track my shipment status?',
      a: 'Once your order is dispatched, you will receive an SMS and WhatsApp update with your Delhivery/Shiprocket tracking link. You can also track it directly on our /track-order page.'
    },
    {
      q: 'What if I receive a damaged or wrong product?',
      a: 'We offer an easy 7-day replacement guarantee. Simply message our WhatsApp support (+91 98765 43210) with your order ID and a quick photo/video of the item.'
    },
    {
      q: 'Are there any hidden delivery charges?',
      a: 'No hidden charges! We offer FREE Express Shipping on orders above ₹799. For COD orders, a standard ₹49 handling fee is added to cover logistics collection.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12">
        <div className="text-center mb-8">
          <div className="p-3 bg-blue-50 text-[#2874F0] rounded-2xl w-fit mx-auto mb-3">
            <HelpCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xs text-slate-500 mt-1">Everything you need to know about ordering on DropKart</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between font-bold text-sm text-slate-900"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${openIdx === idx ? 'rotate-180 text-[#2874F0]' : 'text-slate-400'}`} />
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-5 text-xs text-slate-600 border-t border-slate-100 pt-3 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
