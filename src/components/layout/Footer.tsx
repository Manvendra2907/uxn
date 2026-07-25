'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, Headphones, Send, CreditCard, Lock, Check } from 'lucide-react';
import { useToastStore } from '@/store/useToastStore';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const addToast = useToastStore((state) => state.addToast);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubscribed(true);
      addToast({
        type: 'success',
        title: 'Subscribed!',
        message: 'You have been subscribed to exclusive flash sales and VIP discounts.'
      });
      setEmail('');
    } else {
      addToast({
        type: 'error',
        title: 'Invalid Email',
        message: 'Please enter a valid email address.'
      });
    }
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-12 pb-24 md:pb-12 mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Value Proposition & Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-blue-500/10 text-[#2874F0] rounded-2xl">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Express Delivery</h4>
              <p className="text-xs text-slate-400 mt-0.5">3-5 days delivery across India</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">COD Available</h4>
              <p className="text-xs text-slate-400 mt-0.5">Pay after inspecting order</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-2xl">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Easy 7-Day Returns</h4>
              <p className="text-xs text-slate-400 mt-0.5">Instant replacement guarantee</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-2xl">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">24/7 Support</h4>
              <p className="text-xs text-slate-400 mt-0.5">WhatsApp & email assistance</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-12 border-b border-slate-800">
          {/* Brand & Newsletter */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-[#2874F0] text-white p-2 rounded-xl font-black text-xl">
                DS
              </div>
              <span className="font-extrabold text-2xl text-white">
                DropKart<span className="text-[#2874F0]">.in</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              India&apos;s premier high-converting ecommerce dropshipping marketplace. Delivering top viral smart gadgets, everyday kitchen tools, and car accessories directly to your doorstep.
            </p>

            {/* Newsletter Subscription Form */}
            <div className="mt-4">
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-2">
                Join our VIP Club for Exclusive Deals
              </h5>
              <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="bg-slate-800 border border-slate-700 focus:border-[#2874F0] text-white text-xs px-4 py-2.5 rounded-xl flex-1 outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#2874F0] hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors shadow"
                >

                  {subscribed ? <Check className="w-4 h-4 text-emerald-400" /> : <Send className="w-3.5 h-3.5" />}
                  <span>{subscribed ? 'Subscribed' : 'Join'}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/products" className="hover:text-[#2874F0] transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-[#2874F0] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#2874F0] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#2874F0] transition-colors">
                  My Wishlist
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-[#2874F0] transition-colors">
                  Compare Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Help & Policies
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/contact" className="hover:text-[#2874F0] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#2874F0] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#2874F0] transition-colors">
                  FAQ & Help Center
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#2874F0] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#2874F0] transition-colors">
                  Refund & Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#2874F0] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#2874F0] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Payment Methods & Security */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Accepted Payments
            </h4>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-emerald-400">
                UPI / PhonePe
              </span>
              <span className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-blue-400">
                Google Pay
              </span>
              <span className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-amber-400">
                Paytm / BHIM
              </span>
              <span className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300">
                Visa / MasterCard
              </span>
              <span className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-lg text-purple-400">
                Cash On Delivery (COD)
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-slate-400 text-xs">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>256-Bit SSL Encrypted Checkout</span>
            </div>
          </div>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DropKart.in. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              OWASP Enterprise Security Compliant
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
