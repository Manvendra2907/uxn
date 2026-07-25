'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import ToastContainer from '@/components/ui/ToastContainer';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_ORDERS } from '@/lib/mockData';
import { formatINR } from '@/lib/utils';
import { User, Package, MapPin, Heart, ShieldCheck, Truck, LogOut, ArrowRight } from 'lucide-react';

export default function UserDashboardPage() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <div className="bg-gradient-to-r from-[#0F172A] to-slate-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#2874F0] text-white rounded-full font-black text-xl flex items-center justify-center shadow-md">
              {user?.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black">{user?.name}</h1>
              <p className="text-xs text-slate-300">{user?.email} • {user?.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold px-4 py-2.5 rounded-xl shadow transition-colors"
            >
              Open Admin & Profit Calculator
            </Link>
            <button
              onClick={logout}
              className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Quick Stats & Orders */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                <Package className="w-4 h-4 text-[#2874F0]" /> Recent Orders History
              </h2>

              <div className="space-y-4">
                {MOCK_ORDERS.map((order) => (
                  <div key={order.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm text-slate-900">Order #{order.id}</span>
                        <span className="bg-blue-100 text-[#2874F0] font-bold text-[10px] px-2.5 py-0.5 rounded-full">
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Placed on {order.createdAt.substring(0, 10)} • Courier: {order.courierName}
                      </p>
                      <p className="text-xs font-bold text-slate-800 mt-2">
                        Total Payable: {formatINR(order.grandTotal)} ({order.paymentMethod})
                      </p>
                    </div>

                    <Link
                      href={`/track-order?id=${order.id}`}
                      className="bg-[#2874F0] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow self-start sm:self-center flex items-center gap-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" /> Track Status
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Menu */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Account Shortcuts</h3>
              <Link href="/wishlist" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800">
                <span className="flex items-center gap-2"><Heart className="w-4 h-4 text-rose-500" /> Saved Wishlist</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link href="/track-order" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800">
                <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-blue-500" /> Live Order Tracking</span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
