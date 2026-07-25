'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ToastContainer from '@/components/ui/ToastContainer';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const addToast = useToastStore((state) => state.addToast);

  const [email, setEmail] = useState('manvendra@example.com');
  const [password, setPassword] = useState('Password@123');
  const [captchaAnswer, setCaptchaAnswer] = useState('7');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (captchaAnswer !== '7') {
      addToast({ type: 'error', title: 'CAPTCHA Failed', message: 'Please enter the correct answer (5 + 2 = 7).' });
      return;
    }

    login({
      id: 'usr-1',
      name: 'Manvendra Singh',
      email,
      phone: '+91 98765 43210',
      role: email.includes('admin') ? 'ADMIN' : 'USER',
      createdAt: '2026-01-01'
    });

    addToast({ type: 'success', title: 'Welcome back!', message: 'Signed in successfully.' });
    router.push(email.includes('admin') ? '/admin' : '/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-md mx-auto px-4 w-full py-12 flex flex-col justify-center">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
          <div className="text-center">
            <div className="bg-[#2874F0] text-white p-3 rounded-2xl w-12 h-12 flex items-center justify-center font-black mx-auto mb-3 shadow">
              DS
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Sign In to Your Account</h1>
            <p className="text-xs text-slate-500 mt-1">Manage your orders, saved addresses & wishlist</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 py-2.5 pl-10 pr-4 rounded-xl outline-none focus:border-[#2874F0]"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 py-2.5 pl-10 pr-4 rounded-xl outline-none focus:border-[#2874F0]"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
            </div>

            {/* CAPTCHA Protection Box */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
              <span className="font-bold text-slate-700">Security Check: 5 + 2 = ?</span>
              <input
                type="text"
                required
                value={captchaAnswer}
                onChange={(e) => setCaptchaAnswer(e.target.value)}
                className="w-16 bg-white border border-slate-300 py-1 px-2 rounded-lg text-center font-mono font-bold text-slate-900 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-colors"
            >
              Sign In <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-2 text-xs text-slate-500 border-t border-slate-100">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-[#2874F0] font-bold hover:underline">
              Create One Here
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
