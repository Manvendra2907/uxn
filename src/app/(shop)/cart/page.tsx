'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import ToastContainer from '@/components/ui/ToastContainer';
import { useCartStore } from '@/store/useCartStore';
import { useToastStore } from '@/store/useToastStore';
import { formatINR } from '@/lib/utils';
import { ShoppingBag, Trash2, Tag, ArrowRight, ShieldCheck, Truck, ArrowLeft, Check, Sparkles } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const [couponInput, setCouponInput] = useState('');
  const {
    items,
    removeItem,
    updateQuantity,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscountAmount,
    getGstAmount,
    getShippingFee,
    getGrandTotal
  } = useCartStore();

  const addToast = useToastStore((state) => state.addToast);

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const gstAmount = getGstAmount();
  const shipping = getShippingFee();
  const grandTotal = getGrandTotal();

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      addToast({ type: 'success', title: 'Coupon Applied!', message: res.message });
      setCouponInput('');
    } else {
      addToast({ type: 'error', title: 'Coupon Error', message: res.message });
    }
  };

  const freeShippingThreshold = 799;
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          Shopping Basket ({items.length} items)
        </h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Items List */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free Shipping Progress Indicator */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4">
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-[#2874F0] flex items-center gap-1">
                    <Truck className="w-4 h-4" />
                    {remainingForFreeShipping > 0
                      ? `Add ${formatINR(remainingForFreeShipping)} more for FREE Express Shipping!`
                      : '🎉 You unlocked FREE Express Shipping!'}
                  </span>
                  <span className="text-slate-600">{freeShippingProgress}%</span>
                </div>
                <div className="w-full bg-blue-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#2874F0] h-full transition-all duration-500 rounded-full"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items Card List */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
                {items.map((item) => {
                  const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;

                  return (
                    <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4">
                      {/* Product Image */}
                      <Link href={`/product/${item.product.slug}`} className="shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          className="w-24 h-24 object-cover rounded-2xl border border-slate-200"
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0 text-center sm:text-left">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {item.product.brand}
                        </span>
                        <Link href={`/product/${item.product.slug}`}>
                          <h3 className="text-sm font-bold text-slate-900 line-clamp-1 hover:text-[#2874F0]">
                            {item.product.title}
                          </h3>
                        </Link>
                        {item.selectedVariant && (
                          <p className="text-xs text-slate-500 mt-0.5">
                            Option: <span className="font-semibold">{item.selectedVariant.name}</span>
                          </p>
                        )}
                        <p className="text-xs text-emerald-600 font-semibold mt-1">
                          In Stock • Ships in 24 Hours
                        </p>
                      </div>

                      {/* Quantity Controller */}
                      <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 text-slate-600 hover:bg-slate-200 font-bold"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-bold text-slate-800">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 text-slate-600 hover:bg-slate-200 font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Price & Remove */}
                      <div className="text-right shrink-0">
                        <span className="text-base font-extrabold text-slate-900 block">
                          {formatINR(unitPrice * item.quantity)}
                        </span>
                        <button
                          onClick={() => {
                            removeItem(item.id);
                            addToast({ type: 'info', title: 'Item removed from basket' });
                          }}
                          className="text-xs text-rose-500 hover:underline flex items-center gap-1 justify-end mt-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#2874F0] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" /> Continue Shopping
              </Link>
            </div>

            {/* Right: Order Summary & Coupon */}
            <div className="lg:col-span-4 space-y-6">
              {/* Coupon Apply Box */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-amber-500" /> Apply Discount Coupon
                </h3>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 p-3 rounded-2xl">
                    <div>
                      <span className="font-mono font-extrabold text-xs text-emerald-800">
                        {appliedCoupon.code}
                      </span>
                      <p className="text-[10px] text-emerald-600">
                        {appliedCoupon.discountType === 'PERCENTAGE'
                          ? `${appliedCoupon.discountValue}% Discount Applied`
                          : `Flat ₹${appliedCoupon.discountValue} Off`}
                      </p>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-rose-600 font-bold hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Try FIRST10 or FLAT200"
                      className="bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-xl uppercase font-mono font-bold outline-none focus:border-[#2874F0] flex-1"
                    />
                    <button
                      type="submit"
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              {/* Order Breakdown Card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Order Summary
                </h3>

                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Bag Subtotal:</span>
                    <span className="font-bold text-slate-800">{formatINR(subtotal)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Coupon Savings:</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>GST (18% Included):</span>
                    <span className="font-semibold text-slate-700">{formatINR(gstAmount)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Express Shipping:</span>
                    <span className={shipping === 0 ? 'text-emerald-600 font-bold' : 'font-bold text-slate-800'}>
                      {shipping === 0 ? 'FREE' : formatINR(shipping)}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-900">Grand Total:</span>
                  <span className="text-2xl font-black text-[#2874F0]">{formatINR(grandTotal)}</span>
                </div>

                <button
                  onClick={() => router.push('/checkout')}
                  className="w-full bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-sm py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all mt-4"
                >
                  Proceed to Quick Checkout <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-center pt-2">
                  <span className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    256-Bit SSL Encrypted Indian Gateway
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm my-8">
            <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-800">Your basket is empty</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-6">
              Looks like you haven&apos;t added any smart gadgets or trending items to your cart yet.
            </p>
            <Link
              href="/products"
              className="bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-xs px-8 py-3.5 rounded-2xl shadow inline-flex items-center gap-2"
            >
              Start Shopping Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
