'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ToastContainer from '@/components/ui/ToastContainer';
import { useToastStore } from '@/store/useToastStore';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const addToast = useToastStore((state) => state.addToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addToast({
      type: 'success',
      title: 'Reset Link Sent',
      message: `Password reset instructions sent to ${email}`
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-md mx-auto px-4 w-full py-12 flex flex-col justify-center">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6 text-center">
          {submitted ? (
            <div className="space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h2 className="text-xl font-bold text-slate-900">Check Your Email</h2>
              <p className="text-xs text-slate-500">
                We sent a password reset link to <span className="font-bold text-slate-800">{email}</span>.
              </p>
              <Link href="/login" className="inline-block bg-[#2874F0] text-white font-bold text-xs px-6 py-3 rounded-xl shadow">
                Back to Login
              </Link>
            </div>
          ) : (
            <>
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Forgot Password?</h1>
                <p className="text-xs text-slate-500 mt-1">Enter your email address to reset your password</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs text-left">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-slate-50 border border-slate-200 py-2.5 pl-10 pr-4 rounded-xl outline-none focus:border-[#2874F0]"
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  Send Reset Link <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
