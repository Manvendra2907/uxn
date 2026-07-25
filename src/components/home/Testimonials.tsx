'use client';

import React from 'react';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: 'Aarav Patel',
      location: 'Ahmedabad, Gujarat',
      rating: 5,
      comment: 'Super fast delivery via Delhivery COD! The wireless earbuds quality is mindblowing for ₹899.',
      product: 'UltraBass Wireless Earbuds'
    },
    {
      id: 2,
      name: 'Sneha Kulkarni',
      location: 'Pune, Maharashtra',
      rating: 5,
      comment: 'I ordered the flame diffuser after seeing a video on Instagram. Exactly as shown in the ad!',
      product: 'Aroma Flame LED Diffuser'
    },
    {
      id: 3,
      name: 'Rajesh Iyer',
      location: 'Chennai, Tamil Nadu',
      rating: 5,
      comment: 'Car vacuum suction is legit powerful. Cleaned up my whole car interior in 10 minutes.',
      product: 'High Power Car Vacuum'
    }
  ];

  return (
    <section className="my-16 bg-slate-100 rounded-3xl p-8 border border-slate-200">
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <ShieldCheck className="w-3.5 h-3.5" /> 100% VERIFIED CUSTOMER REVIEWS
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">
          Over 50,000+ Happy Indian Shoppers
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Read real experiences from buyers across India who love our fast COD shipping and quality products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div key={rev.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1 text-amber-500 mb-3">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed italic">
                &quot;{rev.comment}&quot;
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  {rev.name}
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                </h4>
                <span className="text-[10px] text-slate-400">{rev.location}</span>
              </div>
              <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                {rev.product}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
