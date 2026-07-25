'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import ToastContainer from '@/components/ui/ToastContainer';
import ProductCard from '@/components/product/ProductCard';
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from '@/lib/mockData';
import { Filter, SlidersHorizontal, Star, RotateCcw, Search, Check } from 'lucide-react';

function ProductListingContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';
  const filterParam = searchParams.get('filter') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [minRating, setMinRating] = useState<number>(0);
  const [codOnly, setCodOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('popularity');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Extract unique brands
  const allBrands = useMemo(() => {
    return Array.from(new Set(MOCK_PRODUCTS.map((p) => p.brand)));
  }, []);

  const handleBrandToggle = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSelectedBrands([]);
    setMaxPrice(3000);
    setMinRating(0);
    setCodOnly(false);
    setSortBy('popularity');
  };

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((prod) => {
      // Category Filter
      if (selectedCategory && prod.categorySlug !== selectedCategory) {
        return false;
      }
      // Search Query Filter
      if (
        searchParam &&
        !prod.title.toLowerCase().includes(searchParam.toLowerCase()) &&
        !prod.category.toLowerCase().includes(searchParam.toLowerCase()) &&
        !prod.brand.toLowerCase().includes(searchParam.toLowerCase())
      ) {
        return false;
      }
      // Special Filter Param (trending / bestseller)
      if (filterParam === 'trending' && !prod.isTrending) return false;
      if (filterParam === 'bestseller' && !prod.isBestSeller) return false;

      // Brand Filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(prod.brand)) {
        return false;
      }
      // Price Filter
      if (prod.price > maxPrice) {
        return false;
      }
      // Rating Filter
      if (minRating > 0 && prod.rating < minRating) {
        return false;
      }
      // COD Filter
      if (codOnly && !prod.codAvailable) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
      return b.reviewCount - a.reviewCount; // Popularity default
    });
  }, [selectedCategory, searchParam, filterParam, selectedBrands, maxPrice, minRating, codOnly, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <ToastContainer />
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {searchParam
                ? `Search Results for "${searchParam}"`
                : selectedCategory
                ? MOCK_CATEGORIES.find((c) => c.slug === selectedCategory)?.name || 'Category Products'
                : 'All Products'}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Showing <span className="font-bold text-slate-800">{filteredProducts.length}</span> products available for express Indian shipping
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 bg-white border border-slate-200 text-slate-800 px-4 py-2 rounded-xl text-xs font-semibold shadow-sm"
            >
              <Filter className="w-4 h-4 text-[#2874F0]" /> Filters
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-medium shadow-sm">
              <span className="text-slate-400">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-slate-800 font-bold outline-none cursor-pointer"
              >
                <option value="popularity">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block space-y-6 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm h-fit">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#2874F0]" /> Filters
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs font-semibold text-rose-600 hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                Category
              </h4>
              <div className="space-y-1.5 text-xs">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors font-medium ${
                    selectedCategory === '' ? 'bg-blue-50 text-[#2874F0] font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  All Categories
                </button>
                {MOCK_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors font-medium flex items-center justify-between ${
                      selectedCategory === cat.slug
                        ? 'bg-blue-50 text-[#2874F0] font-bold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] opacity-60">({cat.itemCount})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Max Price
                </h4>
                <span className="text-xs font-extrabold text-[#2874F0]">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={400}
                max={5000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#2874F0] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>₹400</span>
                <span>₹5,000</span>
              </div>
            </div>

            {/* Brand Filter */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                Brand
              </h4>
              <div className="space-y-2 text-xs">
                {allBrands.map((brand) => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => handleBrandToggle(brand)}
                      className="rounded text-[#2874F0] focus:ring-[#2874F0]"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                Minimum Rating
              </h4>
              <div className="space-y-1 text-xs">
                {[4, 3, 2].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg flex items-center gap-2 ${
                      minRating === rating ? 'bg-amber-50 text-amber-800 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <span>{rating} Stars & Above</span>
                  </button>
                ))}
              </div>
            </div>

            {/* COD Available Only Checkbox */}
            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                <input
                  type="checkbox"
                  checked={codOnly}
                  onChange={(e) => setCodOnly(e.target.checked)}
                  className="rounded text-emerald-600"
                />
                <span>COD Available Only</span>
              </label>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm my-8">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800">No matching products found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-6">
                  Try clearing some filters or searching for something else.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#2874F0] text-white text-xs font-bold px-6 py-3 rounded-xl shadow"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading Products...</div>}>
      <ProductListingContent />
    </Suspense>
  );
}
