'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import ToastContainer from '@/components/ui/ToastContainer';
import { MOCK_ORDERS } from '@/lib/mockData';
import { formatINR } from '@/lib/utils';
import { Search, Truck, CheckCircle2, Clock, MapPin, PackageCheck, AlertCircle, PhoneCall } from 'lucide-react';

export default function TrackOrderPage() {
  const [query, setQuery] = useState('ORD-98231');
  const [searchedOrder, setSearchedOrder] = useState<any>(MOCK_ORDERS[0]);
  const [errorMsg, setErrorMsg] = useState('');

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanQuery = query.trim().toUpperCase();

    const found = MOCK_ORDERS.find(
      (o) => o.id.toUpperCase() === cleanQuery || o.trackingNumber.toUpperCase() === cleanQuery
    );

    if (found) {
      setSearchedOrder(found);
    } else {
      setErrorMsg('No order found with this Order ID or Tracking AWB number.');
    }
  };

  const steps = [
    { label: 'Order Confirmed', sub: '23 Jul 2026, 10:30 AM', done: true },
    { label: 'Packed & Dispatched', sub: 'Shiprocket / Delhivery Hub', done: true },
    { label: 'In Transit', sub: 'In Transit to Destination City', done: searchedOrder?.status === 'SHIPPED' || searchedOrder?.status === 'DELIVERED' },
    { label: 'Out for Delivery', sub: 'Delivery Agent Assigned', done: searchedOrder?.status === 'OUT_FOR_DELIVERY' || searchedOrder?.status === 'DELIVERED' },
    { label: 'Delivered', sub: 'Estimated 27 Jul 2026', done: searchedOrder?.status === 'DELIVERED' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="p-3 bg-blue-50 text-[#2874F0] rounded-2xl w-fit mx-auto mb-3">
            <Truck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Track Your Shipment
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Enter your Order ID (e.g. ORD-98231) or Tracking AWB Number
          </p>
        </div>

        {/* Search Input Box */}
        <form onSubmit={handleTrack} className="bg-white p-4 rounded-3xl border border-slate-200 shadow-md flex gap-2 mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Order ID or Tracking Number..."
            className="flex-1 bg-slate-50 border border-slate-200 font-mono font-bold text-slate-900 text-sm px-4 py-3 rounded-2xl outline-none focus:border-[#2874F0]"
          />
          <button
            type="submit"
            className="bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-xs px-6 py-3 rounded-2xl shadow flex items-center gap-1.5 transition-colors"
          >
            <Search className="w-4 h-4" /> Track
          </button>
        </form>

        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-xs flex items-center gap-2 mb-8">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {searchedOrder && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
            {/* Order Header Summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold text-[#2874F0] uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-full">
                  Status: {searchedOrder.status}
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-2">
                  Order #{searchedOrder.id}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Courier: <span className="font-bold text-slate-800">{searchedOrder.courierName}</span> • AWB: <span className="font-mono font-bold text-slate-800">{searchedOrder.trackingNumber}</span>
                </p>
              </div>

              <div className="text-left sm:text-right bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <span className="text-[10px] text-slate-400 block uppercase font-semibold">Estimated Delivery</span>
                <span className="text-sm font-extrabold text-emerald-700">{searchedOrder.estimatedDelivery}</span>
              </div>
            </div>

            {/* Multi-Step Timeline */}
            <div className="space-y-6">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Shipment Progress Timeline
              </h4>

              <div className="relative pl-6 space-y-6 border-l-2 border-slate-200 ml-3">
                {steps.map((step, idx) => (
                  <div key={idx} className="relative">
                    <span
                      className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        step.done ? 'bg-emerald-600 text-white shadow' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </span>

                    <div>
                      <h5 className={`text-sm font-bold ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.label}
                      </h5>
                      <p className="text-xs text-slate-500 mt-0.5">{step.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Items Preview */}
            <div className="pt-6 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                Package Contents
              </h4>
              <div className="space-y-3">
                {searchedOrder.items.map((item: any, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt="" className="w-12 h-12 object-cover rounded-xl border" />
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-bold text-slate-900 truncate">{item.title}</h5>
                      <span className="text-[11px] text-slate-500">Qty: {item.quantity}</span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-900">{formatINR(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
