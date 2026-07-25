'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ToastContainer from '@/components/ui/ToastContainer';
import { MOCK_METRICS, MOCK_PRODUCTS, MOCK_ORDERS } from '@/lib/mockData';
import { formatINR } from '@/lib/utils';
import { useToastStore } from '@/store/useToastStore';
import {
  TrendingUp,
  DollarSign,
  Package,
  ShoppingCart,
  Calculator,
  SlidersHorizontal,
  Tag,
  Truck,
  Plus,
  Edit,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  BarChart3,
  Layers
} from 'lucide-react';

export default function AdminDashboardPage() {
  const addToast = useToastStore((state) => state.addToast);

  // Dropshipping Calculator State
  const [supplierCostInput, setSupplierCostInput] = useState<number>(340);
  const [sellingPriceInput, setSellingPriceInput] = useState<number>(999);
  const [adCpaInput, setAdCpaInput] = useState<number>(200); // Target Facebook/Insta CPA
  const [monthlyUnits, setMonthlyUnits] = useState<number>(500);

  // Product Manager State
  const [productsList, setProductsList] = useState(MOCK_PRODUCTS);

  // Calculator Math
  const grossMargin = sellingPriceInput - supplierCostInput;
  const netProfitPerUnit = grossMargin - adCpaInput;
  const netProfitMarginPercentage = ((netProfitPerUnit / sellingPriceInput) * 100).toFixed(1);
  const totalMonthlyNetProfit = netProfitPerUnit * monthlyUnits;

  const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
    addToast({
      type: 'success',
      title: 'Order Status Updated',
      message: `Order #${orderId} set to ${newStatus}`
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A] text-slate-100">
      <ToastContainer />

      {/* Admin Top Header */}
      <header className="bg-slate-900 border-b border-slate-800 py-4 px-6 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-slate-950 font-black p-2 rounded-xl text-lg">
              ADMIN
            </div>
            <div>
              <h1 className="text-lg font-black text-white leading-none">
                DropKart Dropshipping HQ
              </h1>
              <p className="text-[10px] text-amber-400 font-bold mt-0.5">
                Indian Supplier Margin & Profit Control Center
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl transition-colors font-bold"
            >
              ← Back to Storefront
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 space-y-8">
        {/* Top Analytics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-slate-400 font-semibold">Total Sales Revenue</span>
              <div className="p-2 bg-blue-500/10 text-[#2874F0] rounded-xl">
                <DollarSign className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-white">{formatINR(MOCK_METRICS.totalRevenue)}</h3>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" /> +24.8% vs last month
            </span>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-slate-400 font-semibold">Net Profit (After Cost & Ads)</span>
              <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-emerald-400">{formatINR(MOCK_METRICS.totalNetProfit)}</h3>
            <span className="text-[10px] text-slate-400 font-medium block mt-1">
              Margin: {MOCK_METRICS.averageMargin}%
            </span>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-slate-400 font-semibold">Total Orders Processed</span>
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl">
                <ShoppingCart className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-white">{MOCK_METRICS.totalOrders}</h3>
            <span className="text-[10px] text-amber-400 font-semibold block mt-1">
              {MOCK_METRICS.pendingCodFulfillments} Pending COD Orders
            </span>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-slate-400 font-semibold">Supplier Payout Cost</span>
              <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-white">{formatINR(MOCK_METRICS.totalSupplierCost)}</h3>
            <span className="text-[10px] text-slate-400 block mt-1">Direct Factory Fulfillment</span>
          </div>
        </div>

        {/* Dropshipping Margin & Net Profit Calculator Tool */}
        <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 rounded-3xl border border-indigo-900/50 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500 text-slate-950 rounded-2xl">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">
                Interactive Dropshipping Profit & Margin Calculator
              </h2>
              <p className="text-xs text-slate-300">
                Simulate your supplier product cost, selling price, and Facebook/Instagram ad spend to forecast monthly net profits.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4 border-t border-indigo-900/40">
            {/* Input 1: Supplier Cost */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Supplier Cost (CP): ₹{supplierCostInput}
              </label>
              <input
                type="range"
                min={100}
                max={2000}
                step={10}
                value={supplierCostInput}
                onChange={(e) => setSupplierCostInput(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Input 2: Target Selling Price */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Target Selling Price (SP): ₹{sellingPriceInput}
              </label>
              <input
                type="range"
                min={300}
                max={5000}
                step={10}
                value={sellingPriceInput}
                onChange={(e) => setSellingPriceInput(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            {/* Input 3: Target Social Ad CPA */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Ad CPA per Order: ₹{adCpaInput}
              </label>
              <input
                type="range"
                min={50}
                max={600}
                step={10}
                value={adCpaInput}
                onChange={(e) => setAdCpaInput(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            {/* Input 4: Expected Monthly Volume */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Monthly Volume: {monthlyUnits} Orders
              </label>
              <input
                type="range"
                min={100}
                max={5000}
                step={50}
                value={monthlyUnits}
                onChange={(e) => setMonthlyUnits(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-indigo-900/40">
            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800">
              <span className="text-[11px] text-slate-400 font-semibold block">Net Profit Per Unit</span>
              <span className={`text-2xl font-black ${netProfitPerUnit > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {formatINR(netProfitPerUnit)}
              </span>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800">
              <span className="text-[11px] text-slate-400 font-semibold block">Net Profit Margin %</span>
              <span className="text-2xl font-black text-amber-400">{netProfitMarginPercentage}%</span>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800">
              <span className="text-[11px] text-slate-400 font-semibold block">Forecasted Monthly Net Profit</span>
              <span className="text-2xl font-black text-[#2874F0]">{formatINR(totalMonthlyNetProfit)}</span>
            </div>
          </div>
        </section>

        {/* Product Catalog & Supplier SKUs Table */}
        <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Package className="w-5 h-5 text-[#2874F0]" /> Dropshipping Product & Supplier SKU Manager
            </h2>
            <button
              onClick={() => addToast({ type: 'info', title: 'CSV Bulk Upload Ready' })}
              className="bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Product / CSV Import
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Product Details</th>
                  <th className="py-3 px-4">Supplier SKU</th>
                  <th className="py-3 px-4">Supplier Cost</th>
                  <th className="py-3 px-4">Selling Price</th>
                  <th className="py-3 px-4">Margin (₹)</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {productsList.map((prod) => {
                  const margin = prod.price - prod.supplierCost;
                  return (
                    <tr key={prod.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3 px-4 flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={prod.images[0]} alt="" className="w-10 h-10 object-cover rounded-lg border border-slate-700" />
                        <div>
                          <h4 className="font-bold text-white max-w-xs truncate">{prod.title}</h4>
                          <span className="text-[10px] text-slate-400">{prod.category}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-amber-400">{prod.supplierSku}</td>
                      <td className="py-3 px-4 font-semibold text-rose-400">{formatINR(prod.supplierCost)}</td>
                      <td className="py-3 px-4 font-extrabold text-white">{formatINR(prod.price)}</td>
                      <td className="py-3 px-4 font-extrabold text-emerald-400">{formatINR(margin)}</td>
                      <td className="py-3 px-4">{prod.stock} units</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => addToast({ type: 'info', title: 'Edit Product', message: prod.title })}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Order Fulfillment Status Table */}
        <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4">
            <Truck className="w-5 h-5 text-amber-500" /> Customer Orders & Logistics Status
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Order ID & Customer</th>
                  <th className="py-3 px-4">AWB Tracking</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Net Profit</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {MOCK_ORDERS.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-4">
                      <h4 className="font-bold text-white">{ord.id}</h4>
                      <span className="text-[10px] text-slate-400">{ord.userName} ({ord.shippingAddress.city})</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-blue-400">{ord.trackingNumber}</td>
                    <td className="py-3 px-4">
                      <span className={`font-bold px-2 py-0.5 rounded ${ord.paymentMethod === 'COD' ? 'bg-amber-950 text-amber-400' : 'bg-blue-950 text-blue-400'}`}>
                        {ord.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-white">{formatINR(ord.grandTotal)}</td>
                    <td className="py-3 px-4 font-bold text-emerald-400">{formatINR(ord.netProfit)}</td>
                    <td className="py-3 px-4 font-bold text-amber-400">{ord.status}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleUpdateOrderStatus(ord.id, 'SHIPPED')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1 rounded-lg text-[11px]"
                      >
                        Mark Shipped
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
