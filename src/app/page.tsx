import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import ToastContainer from '@/components/ui/ToastContainer';
import HeroSlider from '@/components/home/HeroSlider';
import CategoryGrid from '@/components/home/CategoryGrid';
import FlashSaleTimer from '@/components/home/FlashSaleTimer';
import Testimonials from '@/components/home/Testimonials';
import ProductCard from '@/components/product/ProductCard';
import { MOCK_PRODUCTS } from '@/lib/mockData';
import { Zap, TrendingUp, Award, Sparkles, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'DropKart.in | India\'s #1 Smart Dropshipping Store',
  description: 'Shop viral smart gadgets, home & kitchen essentials, and car accessories with Cash on Delivery across 20,000+ Indian PIN codes.',
  keywords: ['indian dropshipping', 'smart gadgets', 'cash on delivery', 'home kitchen tools', 'car accessories India'],
  openGraph: {
    title: 'DropKart.in | Viral Smart Gadgets & Everyday Essentials',
    description: 'Up to 70% OFF + Extra 10% Prepaid Discount. Fast 3-5 days delivery across India.',
    type: 'website'
  }
};

export default function HomePage() {
  const trendingProducts = MOCK_PRODUCTS.filter((p) => p.isTrending);
  const bestSellers = MOCK_PRODUCTS.filter((p) => p.isBestSeller);

  // Schema markup for Google Rich Snippets
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DropKart India',
    url: 'https://dropkart.in',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://dropkart.in/products?search={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Promotional Hero Slider */}
        <HeroSlider />

        {/* Categories Grid */}
        <CategoryGrid />

        {/* Flash Sale Section */}
        <FlashSaleTimer products={MOCK_PRODUCTS} />

        {/* Trending Products */}
        <section className="my-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 text-[#2874F0] rounded-xl">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Trending Viral Products
                </h2>
                <p className="text-xs text-slate-500">
                  Most viewed items on Instagram Reels & TikTok
                </p>
              </div>
            </div>
            <Link
              href="/products?filter=trending"
              className="text-xs font-bold text-[#2874F0] hover:underline flex items-center gap-1"
            >
              See All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Trust Banner Callout */}
        <section className="my-12 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              100% Risk Free Shopping
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Inspect Package Before Paying (COD)
            </h3>
            <p className="text-xs text-blue-100 max-w-xl">
              We partner with Shiprocket, Delhivery & Blue Dart to provide reliable Cash on Delivery across 20,000+ Indian pincodes.
            </p>
          </div>

          <Link
            href="/products"
            className="bg-white text-[#2874F0] hover:bg-slate-100 font-extrabold text-sm px-6 py-3.5 rounded-2xl shadow-lg hover:scale-105 transition-all whitespace-nowrap"
          >
            Start Shopping Now
          </Link>
        </section>

        {/* Best Sellers */}
        <section className="my-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-amber-100 text-amber-600 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Best Sellers in India
                </h2>
                <p className="text-xs text-slate-500">
                  Highest rated products with 1,000+ verified customer reviews
                </p>
              </div>
            </div>
            <Link
              href="/products?filter=bestseller"
              className="text-xs font-bold text-[#2874F0] hover:underline flex items-center gap-1"
            >
              See All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <Testimonials />
      </main>

      <Footer />
      <WhatsAppButton />
      <MobileBottomNav />
    </div>
  );
}
