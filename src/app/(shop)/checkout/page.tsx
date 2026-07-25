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
import { formatINR, validateIndianPincode } from '@/lib/utils';
import { PaymentMethod, ShippingAddress } from '@/types';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  QrCode,
  Banknote,
  CheckCircle2,
  Lock,
  Download,
  Check,
  MapPin,
  ArrowRight
} from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getDiscountAmount, getGstAmount, getShippingFee, getGrandTotal, clearCart } = useCartStore();
  const addToast = useToastStore((state) => state.addToast);

  const [shippingForm, setShippingForm] = useState<ShippingAddress>({
    fullName: 'Manvendra Singh',
    phone: '+91 98765 43210',
    email: 'manvendra@example.com',
    addressLine1: 'Flat 402, Green Acres Apt',
    addressLine2: 'HSR Layout Sector 2',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560102',
    landmark: 'Near BDA Complex'
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiVpa, setUpiVpa] = useState('manvendra@upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const gstAmount = getGstAmount();
  const shipping = getShippingFee();
  const codFee = paymentMethod === 'COD' ? 49 : 0;
  const grandTotal = getGrandTotal() + codFee;

  const handlePincodeChange = (pin: string) => {
    setShippingForm({ ...shippingForm, pincode: pin });
    if (pin.length === 6) {
      const info = validateIndianPincode(pin);
      if (info) {
        setShippingForm((prev) => ({ ...prev, city: info.city, state: info.state }));
      }
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingForm.fullName || !shippingForm.phone || !shippingForm.addressLine1 || !shippingForm.pincode) {
      addToast({ type: 'error', title: 'Missing Information', message: 'Please fill all required shipping fields.' });
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const newOrder = {
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        trackingNumber: `DEL-${Math.floor(10000000 + Math.random() * 90000000)}`,
        courierName: 'Delhivery Express',
        date: new Date().toLocaleDateString('en-IN'),
        items: [...items],
        shippingAddress: shippingForm,
        subtotal,
        gstAmount,
        discount,
        shippingFee: shipping,
        codFee,
        grandTotal,
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'PAID'
      };

      setPlacedOrder(newOrder);
      clearCart();
      addToast({ type: 'success', title: 'Order Confirmed!', message: `Order #${newOrder.id} placed successfully.` });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          Express Checkout & Payment
        </h1>

        {placedOrder ? (
          /* Order Confirmation Screen */
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900">Order Placed Successfully!</h2>
              <p className="text-xs text-slate-500 mt-1">
                Order ID: <span className="font-mono font-bold text-slate-800">{placedOrder.id}</span> • Tracking No: <span className="font-mono font-bold text-[#2874F0]">{placedOrder.trackingNumber}</span>
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between font-semibold text-slate-700">
                <span>Courier Partner:</span>
                <span className="text-[#2874F0]">{placedOrder.courierName}</span>
              </div>
              <div className="flex justify-between font-semibold text-slate-700">
                <span>Estimated Delivery:</span>
                <span>3-4 Business Days</span>
              </div>
              <div className="flex justify-between font-semibold text-slate-700">
                <span>Payment Mode:</span>
                <span>{placedOrder.paymentMethod} ({placedOrder.paymentStatus})</span>
              </div>
              <div className="flex justify-between font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Amount Payable:</span>
                <span>{formatINR(placedOrder.grandTotal)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3.5 rounded-xl shadow flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download GST Invoice
              </button>
              <Link
                href="/dashboard/orders"
                className="flex-1 bg-[#2874F0] hover:bg-blue-700 text-white text-xs font-bold py-3.5 rounded-xl shadow flex items-center justify-center gap-2"
              >
                Track Shipment Status
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Shipping Address & Payment Selection */}
            <div className="lg:col-span-8 space-y-6">
              {/* Shipping Address Card */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#2874F0]" /> 1. Shipping Address (India)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.fullName}
                      onChange={(e) => setShippingForm({ ...shippingForm, fullName: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-[#2874F0]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Mobile Number (For SMS Updates) *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-[#2874F0]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={shippingForm.email}
                      onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-[#2874F0]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">PIN Code *</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={shippingForm.pincode}
                      onChange={(e) => handlePincodeChange(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-[#2874F0] font-mono font-bold"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-semibold text-slate-700 mb-1">Flat / House No. / Building Name *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.addressLine1}
                      onChange={(e) => setShippingForm({ ...shippingForm, addressLine1: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-[#2874F0]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-[#2874F0]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">State *</label>
                    <input
                      type="text"
                      required
                      value={shippingForm.state}
                      onChange={(e) => setShippingForm({ ...shippingForm, state: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-[#2874F0]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Gateway Selection */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#2874F0]" /> 2. Select Payment Option
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* UPI */}
                  <label
                    onClick={() => setPaymentMethod('UPI')}
                    className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition-all ${
                      paymentMethod === 'UPI' ? 'border-[#2874F0] bg-blue-50/60 ring-2 ring-blue-100' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="p-2 bg-[#2874F0] text-white rounded-xl">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900">UPI / PhonePe / GPay</h4>
                      <p className="text-[10px] text-slate-500">Instant Approval • Extra 5% OFF</p>
                    </div>
                  </label>

                  {/* Cards */}
                  <label
                    onClick={() => setPaymentMethod('CARD')}
                    className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition-all ${
                      paymentMethod === 'CARD' ? 'border-[#2874F0] bg-blue-50/60 ring-2 ring-blue-100' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="p-2 bg-slate-900 text-white rounded-xl">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900">Credit / Debit Card</h4>
                      <p className="text-[10px] text-slate-500">Visa, MasterCard, RuPay</p>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label
                    onClick={() => setPaymentMethod('COD')}
                    className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition-all ${
                      paymentMethod === 'COD' ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-100' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="p-2 bg-amber-500 text-white rounded-xl">
                      <Banknote className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900">Cash on Delivery (COD)</h4>
                      <p className="text-[10px] text-amber-700 font-medium">₹49 COD Handling Fee Applies</p>
                    </div>
                  </label>
                </div>

                {/* Sub-inputs based on payment choice */}
                {paymentMethod === 'UPI' && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                    <label className="block font-semibold text-slate-700 mb-1">Enter UPI VPA ID (e.g. mobile@ybl / gpay)</label>
                    <input
                      type="text"
                      value={upiVpa}
                      onChange={(e) => setUpiVpa(e.target.value)}
                      placeholder="yourname@upi"
                      className="w-full bg-white border border-slate-200 p-2.5 rounded-xl font-mono text-xs outline-none focus:border-[#2874F0]"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Order Summary & Place Order Button */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Summary ({items.length} items)
                </h3>

                <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 text-xs">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.product.images[0]} alt="" className="w-12 h-12 object-cover rounded-xl border" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-800 truncate">{item.product.title}</h4>
                        <span className="text-slate-400">Qty: {item.quantity}</span>
                      </div>
                      <span className="font-extrabold text-slate-900">{formatINR(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-bold text-slate-800">{formatINR(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Discount:</span>
                      <span>-{formatINR(discount)}</span>
                    </div>
                  )}
                  {paymentMethod === 'COD' && (
                    <div className="flex justify-between text-amber-700 font-semibold">
                      <span>COD Handling Charge:</span>
                      <span>+{formatINR(49)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST (18% Included):</span>
                    <span className="font-semibold text-slate-700">{formatINR(gstAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span className="text-emerald-600 font-bold">FREE</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="text-sm font-bold text-slate-900">Total Amount:</span>
                  <span className="text-2xl font-black text-[#2874F0]">{formatINR(grandTotal)}</span>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-[#2874F0] hover:bg-blue-700 disabled:bg-slate-400 text-white font-extrabold text-sm py-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all mt-4"
                >
                  {isProcessing ? 'Processing Payment...' : 'Confirm & Place Order'} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        )}
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
