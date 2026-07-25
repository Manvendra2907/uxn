'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import ToastContainer from '@/components/ui/ToastContainer';
import ProductCard from '@/components/product/ProductCard';
import { MOCK_PRODUCTS } from '@/lib/mockData';
import { formatINR, validateIndianPincode } from '@/lib/utils';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCompareStore } from '@/store/useCompareStore';
import { useToastStore } from '@/store/useToastStore';
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Heart,
  ShoppingBag,
  Zap,
  MapPin,
  Check,
  Share2,
  Sliders,
  Play,
  ThumbsUp,
  MessageCircle
} from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const product = MOCK_PRODUCTS.find((p) => p.slug === slug) || MOCK_PRODUCTS[0];

  const [selectedImage, setSelectedImage] = useState<string>(product.images[0]);
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [pincode, setPincode] = useState<string>('560102'); // Default Bangalore pincode
  const [pincodeResult, setPincodeResult] = useState(validateIndianPincode('560102'));
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');

  const addItem = useCartStore((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { addToCompare, isInCompare } = useCompareStore();
  const addToast = useToastStore((state) => state.addToast);

  const isWishlisted = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateIndianPincode(pincode);
    setPincodeResult(res);
    if (res) {
      addToast({
        type: 'success',
        title: 'Pincode Serviceable',
        message: `Delivery in ${res.deliveryDays} days to ${res.city}, ${res.state} via ${res.courier}`
      });
    } else {
      addToast({
        type: 'error',
        title: 'Invalid Pincode',
        message: 'Please enter a valid 6-digit Indian PIN code.'
      });
    }
  };

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentOriginalPrice = selectedVariant ? selectedVariant.originalPrice : product.originalPrice;

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
    addToast({
      type: 'success',
      title: 'Added to Basket',
      message: `${quantity}x ${product.title} added to your cart.`
    });
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity);
    router.push('/checkout');
  };

  const handleWishlistToggle = () => {
    const added = toggleWishlist(product);
    addToast({
      type: added ? 'success' : 'info',
      title: added ? 'Added to Wishlist' : 'Removed from Wishlist',
      message: product.title
    });
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: product.title, url });
    } else {
      navigator.clipboard.writeText(url);
      addToast({
        type: 'success',
        title: 'Link Copied!',
        message: 'Product link copied to clipboard.'
      });
    }
  };

  // Frequently bought together items
  const frequentlyBought = MOCK_PRODUCTS.filter(
    (p) => product.frequentlyBoughtTogetherIds?.includes(p.id)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 pb-24 md:pb-12">
        {/* Breadcrumb Navigation */}
        <nav className="text-xs text-slate-500 mb-6 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#2874F0]">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#2874F0]">Products</Link>
          <span>/</span>
          <Link href={`/products?category=${product.categorySlug}`} className="hover:text-[#2874F0]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold truncate max-w-xs">{product.title}</span>
        </nav>

        {/* Main Product Details Layout */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Image Gallery & Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500 cursor-zoom-in"
              />
              <span className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-medium px-3 py-1 rounded-full">
                🔍 Hover to Zoom Image
              </span>
            </div>

            {/* Thumbnail Carousel */}
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === img ? 'border-[#2874F0] ring-2 ring-blue-100' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info & Buy Box */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="bg-blue-50 text-[#2874F0] font-bold text-xs px-3 py-1 rounded-full">
                  {product.brand}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleWishlistToggle}
                    className={`p-2 rounded-full border transition-colors ${
                      isWishlisted ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-full bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100 transition-colors"
                    aria-label="Share"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {product.title}
              </h1>

              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Rating & Reviews Bar */}
              <div className="flex items-center gap-3 mt-4">
                <div className="bg-emerald-600 text-white font-bold text-xs px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <span>{product.rating}</span>
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
                <span className="text-xs text-slate-600 font-medium">
                  {product.reviewCount} Verified Customer Ratings
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> 100% Original Guarantee
                </span>
              </div>

              {/* Pricing Section */}
              <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-slate-900">
                    {formatINR(currentPrice)}
                  </span>
                  {currentOriginalPrice > currentPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatINR(currentOriginalPrice)}
                    </span>
                  )}
                  <span className="bg-rose-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-full">
                    {product.discountPercentage}% OFF
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Inclusive of all taxes (GST 18%). Free express shipping across India.
                </p>
              </div>

              {/* Variant Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                    Select Color / Option:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-2 ${
                          selectedVariant?.id === variant.id
                            ? 'border-[#2874F0] bg-blue-50 text-[#2874F0] ring-2 ring-blue-100'
                            : 'border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        {variant.colorHex && (
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-slate-300"
                            style={{ backgroundColor: variant.colorHex }}
                          />
                        )}
                        <span>{variant.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* PIN Code Delivery Calculator */}
              <div className="mt-6 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-[#2874F0]" />
                  <h4 className="text-xs font-bold text-slate-800">
                    Check Delivery & COD Availability
                  </h4>
                </div>
                <form onSubmit={handlePincodeCheck} className="flex gap-2">
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    maxLength={6}
                    placeholder="Enter 6-digit PIN code"
                    className="bg-white border border-slate-200 text-xs px-3 py-2 rounded-xl focus:border-[#2874F0] outline-none flex-1 font-mono font-bold"
                  />
                  <button
                    type="submit"
                    className="bg-[#2874F0] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors"
                  >
                    Check
                  </button>
                </form>

                {pincodeResult && (
                  <div className="mt-3 text-xs text-slate-700 space-y-1">
                    <p className="font-semibold text-emerald-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Delivery in {pincodeResult.deliveryDays} business days to {pincodeResult.city}, {pincodeResult.state}
                    </p>
                    <p className="text-slate-600">
                      Shipped via <span className="font-bold text-slate-800">{pincodeResult.courier}</span> • {pincodeResult.codAvailable ? '✅ Cash on Delivery Available' : 'Prepaid Only'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-slate-700">Quantity:</span>
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-bold text-slate-800">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
                  >
                    +
                  </button>
                </div>

                <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
                  🔥 Hurry! Only {product.stock} left in stock
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={handleAddToCart}
                  className="bg-[#0F172A] hover:bg-slate-800 text-white font-extrabold text-sm py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <ShoppingBag className="w-4 h-4" /> Add to Basket
                </button>
                <button
                  onClick={handleBuyNow}
                  className="bg-[#2874F0] hover:bg-blue-700 text-white font-extrabold text-sm py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all"
                >
                  <Zap className="w-4 h-4 fill-current" /> Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Bought Together Widget */}
        {frequentlyBought.length > 0 && (
          <section className="my-12 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500 fill-current" /> Frequently Bought Together
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {frequentlyBought.map((bundleItem) => (
                <div key={bundleItem.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={bundleItem.images[0]} alt="" className="w-16 h-16 object-cover rounded-xl border border-slate-200" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 truncate">{bundleItem.title}</h4>
                    <span className="text-sm font-black text-[#2874F0]">{formatINR(bundleItem.price)}</span>
                  </div>
                  <button
                    onClick={() => addItem(bundleItem)}
                    className="text-xs bg-[#2874F0] text-white font-bold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Specifications & Customer Reviews Tabs */}
        <section className="my-12 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
            <button
              onClick={() => setActiveTab('desc')}
              className={`px-6 py-4 transition-colors ${activeTab === 'desc' ? 'bg-white text-[#2874F0] border-b-2 border-[#2874F0]' : 'hover:text-slate-900'}`}
            >
              Description & Highlights
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-6 py-4 transition-colors ${activeTab === 'specs' ? 'bg-white text-[#2874F0] border-b-2 border-[#2874F0]' : 'hover:text-slate-900'}`}
            >
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-6 py-4 transition-colors ${activeTab === 'reviews' ? 'bg-white text-[#2874F0] border-b-2 border-[#2874F0]' : 'hover:text-slate-900'}`}
            >
              Customer Reviews ({product.reviews.length})
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'desc' && (
              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p>{product.description}</p>
                <h4 className="font-bold text-slate-900 text-sm mt-4">Key Features:</h4>
                <ul className="list-disc pl-5 space-y-1 text-slate-600">
                  {product.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="font-semibold text-slate-500">{key}:</span>
                    <span className="font-bold text-slate-800">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">{rev.userName}</span>
                        {rev.verifiedPurchase && (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                            Verified Buyer
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>

                    <div className="flex items-center text-amber-500 gap-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <h5 className="font-bold text-xs text-slate-800">{rev.title}</h5>
                    <p className="text-xs text-slate-600">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Sticky Mobile Add To Cart Bar */}
      <div className="md:hidden fixed bottom-14 left-0 right-0 z-30 bg-white border-t border-slate-200 p-3 shadow-2xl flex items-center justify-between gap-3">
        <div>
          <span className="text-xs text-slate-400">Total Price:</span>
          <span className="block text-base font-black text-slate-900">{formatINR(currentPrice * quantity)}</span>
        </div>

        <button
          onClick={handleBuyNow}
          className="flex-1 bg-[#2874F0] text-white font-extrabold text-xs py-3 rounded-xl shadow-lg flex items-center justify-center gap-1.5"
        >
          <Zap className="w-4 h-4 fill-current" /> Fast Buy Now
        </button>
      </div>

      <Footer />
      <WhatsAppButton />
      <MobileBottomNav />
    </div>
  );
}
