'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Truck,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Zap,
  TrendingUp,
  SlidersHorizontal,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useAuthStore } from '@/store/useAuthStore';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '@/lib/mockData';
import { formatINR } from '@/lib/utils';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const cartItemCount = useCartStore((state) => state.getItemCount());
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const { user, isAuthenticated, logout } = useAuthStore();

  // Close search auto-suggestions on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const filteredSuggestions = searchQuery.trim()
    ? MOCK_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  if (pathname.startsWith('/admin')) {
    return null; // Admin has its own clean sidebar layout
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-[#0F172A] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium text-amber-400">
              <Zap className="w-3.5 h-3.5 fill-current" />
              FLASH SALE: Up to 70% OFF + Extra 10% OFF on Prepaid Orders
            </span>
            <span className="hidden lg:inline text-slate-400">|</span>
            <span className="hidden lg:flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              COD Available across 20,000+ PIN Codes
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/track-order"
              className="flex items-center gap-1 hover:text-amber-400 transition-colors"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Track Order</span>
            </Link>
            <span className="text-slate-400">|</span>
            <Link href="/faq" className="hover:text-amber-400 transition-colors">
              Help & Support
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle Navigation"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-[#2874F0] text-white p-2 rounded-xl font-black text-xl tracking-wider shadow-md group-hover:scale-105 transition-transform">
                DS
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-[#2874F0] transition-colors leading-none">
                  DropKart<span className="text-[#2874F0]">.in</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-600 mt-0.5">
                  India&apos;s Smart Store
                </span>
              </div>
            </Link>
          </div>

          {/* Instant Search Bar */}
          <div ref={searchRef} className="flex-1 max-w-2xl relative hidden md:block">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                placeholder="Search smart gadgets, kitchen essentials, car accessories..."
                className="w-full bg-slate-100 border border-slate-200 focus:border-[#2874F0] focus:bg-white text-slate-900 placeholder-slate-400 rounded-full py-2.5 pl-5 pr-12 text-sm outline-none transition-all shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#2874F0] hover:bg-blue-700 text-white px-4 rounded-full flex items-center justify-center transition-colors shadow"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Auto Suggestions Modal */}
            {isSearchOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {filteredSuggestions.length > 0 ? (
                  <div className="p-2 divide-y divide-slate-100">
                    {filteredSuggestions.map((prod) => (
                      <Link
                        key={prod.id}
                        href={`/product/${prod.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-xl transition-colors"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={prod.images[0]}
                          alt={prod.title}
                          className="w-12 h-12 object-cover rounded-lg border border-slate-200"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-slate-800 truncate">
                            {prod.title}
                          </h4>
                          <span className="text-xs text-slate-500">{prod.category}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-[#2874F0]">
                            {formatINR(prod.price)}
                          </span>
                          <span className="block text-[10px] text-slate-400 line-through">
                            {formatINR(prod.originalPrice)}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : searchQuery.trim() ? (
                  <div className="p-6 text-center text-sm text-slate-500">
                    No products found matching &quot;<span className="font-semibold">{searchQuery}</span>&quot;
                  </div>
                ) : (
                  <div className="p-4">
                    <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                      Popular Searches
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {['Wireless Earbuds', 'Flame Diffuser', 'Car Vacuum', 'Vegetable Chopper', 'Fitness Watch'].map((item) => (
                        <button
                          key={item}
                          onClick={() => {
                            setSearchQuery(item);
                            router.push(`/products?search=${encodeURIComponent(item)}`);
                            setIsSearchOpen(false);
                          }}
                          className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-[#2874F0] text-slate-700 px-3 py-1.5 rounded-full transition-colors"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Utilities */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Wishlist Icon */}
            <Link
              href="/wishlist"
              className="relative p-2 text-slate-700 hover:text-[#2874F0] transition-colors hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart className="w-6 h-6" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#2874F0] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              href="/cart"
              className="relative p-2 text-slate-700 hover:text-[#2874F0] transition-colors flex items-center gap-2"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <ShoppingBag className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Cart</span>
                <span className="text-xs font-bold text-slate-900">View Basket</span>
              </div>
            </Link>

            {/* User Account / Profile Menu */}
            <div className="relative">
              {isAuthenticated && user ? (
                <button
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 p-2 sm:px-3 sm:py-1.5 rounded-full transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-[#2874F0] text-white font-bold flex items-center justify-center text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden md:inline text-xs font-semibold text-slate-800">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden md:block" />
                </button>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 bg-[#2874F0] hover:bg-blue-700 text-white px-4 py-2 rounded-full text-xs font-semibold shadow transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Login</span>
                </Link>
              )}

              {/* User Dropdown Menu */}
              {isUserDropdownOpen && isAuthenticated && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">{user?.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-400" />
                    My Account Dashboard
                  </Link>
                  <Link
                    href="/dashboard/orders"
                    onClick={() => setIsUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <Truck className="w-4 h-4 text-slate-400" />
                    My Orders
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setIsUserDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-amber-700 font-medium bg-amber-50/60 hover:bg-amber-100/80 transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-amber-600" />
                    Admin Panel & Profit Center
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors text-left border-t border-slate-100 mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Shortcuts Sub-Bar */}
      <div className="bg-slate-50 border-t border-slate-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-medium text-slate-700 overflow-x-auto py-2 no-scrollbar">
          <Link href="/products" className="flex items-center gap-1 hover:text-[#2874F0] whitespace-nowrap">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            All Products
          </Link>
          {MOCK_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="hover:text-[#2874F0] whitespace-nowrap transition-colors"
            >
              {cat.name}
            </Link>
          ))}
          <Link href="/products?filter=trending" className="text-amber-600 font-bold hover:underline whitespace-nowrap">
            🔥 Trending Dropships
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex">
          <div className="bg-white w-4/5 max-w-sm h-full shadow-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="font-extrabold text-lg text-slate-900">
                  DropKart<span className="text-[#2874F0]">.in</span>
                </span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 text-slate-500">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Search Input */}
              <form onSubmit={handleSearchSubmit} className="mt-4 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-slate-100 border border-slate-200 py-2 pl-4 pr-10 rounded-xl text-sm"
                />
                <button type="submit" className="absolute right-2 top-2 text-slate-500">
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Mobile Nav Links */}
              <div className="mt-6 flex flex-col gap-3 font-medium text-slate-800 text-sm">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-slate-50 rounded-lg"
                >
                  Home
                </Link>
                <Link
                  href="/products"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-slate-50 rounded-lg"
                >
                  All Products
                </Link>
                <Link
                  href="/categories"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-slate-50 rounded-lg"
                >
                  Browse Categories
                </Link>
                <Link
                  href="/track-order"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-slate-50 rounded-lg flex items-center gap-2 text-blue-600"
                >
                  <Truck className="w-4 h-4" />
                  Track Shipment
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-amber-50 text-amber-700 rounded-lg flex items-center gap-2 font-bold"
                >
                  <LayoutDashboard className="w-4 h-4 text-amber-600" />
                  Admin & Profit Calculator
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 text-center">
              🇮🇳 Made for Indian Dropshippers
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
