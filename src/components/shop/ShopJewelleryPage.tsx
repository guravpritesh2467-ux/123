import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { PRODUCTS } from '../../data/mockData';
import { ProductCard } from '../products/ProductCard';
import { 
  Filter, 
  SlidersHorizontal, 
  Search, 
  X, 
  Sparkles, 
  ArrowUpDown, 
  Check, 
  ShieldCheck,
  Grid3X3,
  Grid2X2
} from 'lucide-react';

export const ShopJewelleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMetal, setSelectedMetal] = useState<string>('all');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [gridCols, setGridCols] = useState<3 | 2>(3);

  const categories = [
    { id: 'all', label: 'All Jewellery' },
    { id: 'Rings', label: 'Rings' },
    { id: 'Necklaces', label: 'Necklaces & Chokers' },
    { id: 'Earrings', label: 'Earrings & Jhumkas' },
    { id: 'Bracelets', label: 'Bracelets & Bangles' },
    { id: 'Pendants', label: 'Pendants & Chains' }
  ];

  const metalTypes = [
    { id: 'all', label: 'All Metals' },
    { id: 'Rose Gold', label: '18K Rose Gold' },
    { id: 'Yellow Gold', label: '18K / 22K Yellow Gold' },
    { id: 'Platinum', label: 'Platinum 950' },
    { id: 'Polki', label: 'Polki & Kundan' },
    { id: 'Diamond', label: 'Solitaire Diamond' }
  ];

  const occasions = [
    { id: 'all', label: 'All Occasions' },
    { id: 'Bridal', label: 'Bridal & Trousseau' },
    { id: 'Engagement', label: 'Engagement & Solitaires' },
    { id: 'Party', label: 'Cocktail & Evening' },
    { id: 'Daily Luxe', label: 'Daily Wear & Office' }
  ];

  const priceRanges = [
    { id: 'all', label: 'All Prices' },
    { id: 'under-30k', label: 'Under ₹30,000' },
    { id: '30k-60k', label: '₹30,000 - ₹60,000' },
    { id: '60k-120k', label: '₹60,000 - ₹1,20,000' },
    { id: 'above-120k', label: 'Above ₹1,20,000' }
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Metal filter
      if (selectedMetal !== 'all' && !product.material.toLowerCase().includes(selectedMetal.toLowerCase())) {
        return false;
      }
      // Occasion filter
      if (selectedOccasion !== 'all' && !product.occasion.toLowerCase().includes(selectedOccasion.toLowerCase())) {
        return false;
      }
      // Price range filter
      if (priceRange === 'under-30k' && product.price >= 30000) return false;
      if (priceRange === '30k-60k' && (product.price < 30000 || product.price > 60000)) return false;
      if (priceRange === '60k-120k' && (product.price < 60000 || product.price > 120000)) return false;
      if (priceRange === 'above-120k' && product.price < 120000) return false;

      // Text search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return product.name.toLowerCase().includes(q) || product.material.toLowerCase().includes(q) || product.style.toLowerCase().includes(q);
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });
  }, [selectedCategory, selectedMetal, selectedOccasion, priceRange, sortBy, searchQuery]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedMetal('all');
    setSelectedOccasion('all');
    setPriceRange('all');
    setSearchQuery('');
  };

  const activeFiltersCount = (selectedCategory !== 'all' ? 1 : 0) +
    (selectedMetal !== 'all' ? 1 : 0) +
    (selectedOccasion !== 'all' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0);

  return (
    <div className="bg-[#FAF6F2] min-h-screen">
      {/* Header Banner */}
      <div className="bg-gradient-to-b from-[#FFFDFB] to-[#FAF6F2] border-b border-[#F0DDD2] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE8EB] text-[#5C1D2E] text-xs font-bold uppercase tracking-wider mb-2.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B76E79]" />
                Certified Luxury Vault
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#3E1120]">
                Ready-Made Fine Jewellery
              </h1>
              <p className="text-xs sm:text-sm text-[#66454E] mt-1 max-w-xl">
                Curated hallmarked gold, certified natural diamonds, and heritage polki designs ready for 100% insured instant dispatch.
              </p>
            </div>

            {/* Quick Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#A07C86] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search jewellery, stones, styles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] placeholder-[#A07C86] outline-none focus:border-[#5C1D2E] shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C6B75] hover:text-[#2D0C15] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Controls Bar */}
        <div className="bg-white rounded-2xl border border-[#EADBCE] p-4 mb-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden px-3.5 py-2 rounded-xl bg-[#FAF3EF] border border-[#ECD9CE] text-xs font-bold text-[#5C1D2E] flex items-center gap-2 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>

            <span className="text-xs font-medium text-[#7A5B64]">
              Showing <span className="font-bold text-[#3E1120]">{filteredProducts.length}</span> luxury pieces
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#7A5B64] font-medium hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="p-2 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] font-semibold outline-none cursor-pointer"
              >
                <option value="featured">Featured Curations</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>

            {/* Grid Toggle (Desktop) */}
            <div className="hidden sm:flex items-center border border-[#E0D0C5] rounded-xl p-1 bg-[#FAF5F0]">
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  gridCols === 3 ? 'bg-white text-[#5C1D2E] shadow-xs' : 'text-[#8C6B75]'
                }`}
                title="3 Columns"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols(2)}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  gridCols === 2 ? 'bg-white text-[#5C1D2E] shadow-xs' : 'text-[#8C6B75]'
                }`}
                title="2 Columns"
              >
                <Grid2X2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Grid: Sidebar Filter + Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar (3 cols) */}
          <div
            className={`lg:col-span-3 bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs space-y-6 ${
              isMobileFilterOpen ? 'block fixed inset-4 z-50 overflow-y-auto' : 'hidden lg:block sticky top-24'
            }`}
          >
            {/* Mobile Close */}
            <div className="flex items-center justify-between pb-3 border-b border-[#F4E6DE]">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#B76E79]" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#3E1120]">Filters</h3>
              </div>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-bold text-[#5C1D2E] hover:underline cursor-pointer"
                >
                  Reset All
                </button>
              )}
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="lg:hidden p-1 text-[#8C6B75] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 1. Category */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-2.5">
                Jewellery Category
              </label>
              <div className="space-y-1">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCategory(c.id)}
                    className={`w-full p-2 rounded-xl text-xs font-semibold text-left flex items-center justify-between transition-colors cursor-pointer ${
                      selectedCategory === c.id
                        ? 'bg-[#5C1D2E] text-white'
                        : 'text-[#4A3238] hover:bg-[#FAF3EF]'
                    }`}
                  >
                    <span>{c.label}</span>
                    {selectedCategory === c.id && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Metal & Purity */}
            <div className="pt-4 border-t border-[#F4E6DE]">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-2.5">
                Metal Purity
              </label>
              <div className="space-y-1">
                {metalTypes.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMetal(m.id)}
                    className={`w-full p-2 rounded-xl text-xs font-semibold text-left flex items-center justify-between transition-colors cursor-pointer ${
                      selectedMetal === m.id
                        ? 'bg-[#5C1D2E] text-white'
                        : 'text-[#4A3238] hover:bg-[#FAF3EF]'
                    }`}
                  >
                    <span>{m.label}</span>
                    {selectedMetal === m.id && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Occasion */}
            <div className="pt-4 border-t border-[#F4E6DE]">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-2.5">
                Occasion
              </label>
              <div className="space-y-1">
                {occasions.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSelectedOccasion(o.id)}
                    className={`w-full p-2 rounded-xl text-xs font-semibold text-left flex items-center justify-between transition-colors cursor-pointer ${
                      selectedOccasion === o.id
                        ? 'bg-[#5C1D2E] text-white'
                        : 'text-[#4A3238] hover:bg-[#FAF3EF]'
                    }`}
                  >
                    <span>{o.label}</span>
                    {selectedOccasion === o.id && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Price Bracket */}
            <div className="pt-4 border-t border-[#F4E6DE]">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-2.5">
                Price Budget
              </label>
              <div className="space-y-1">
                {priceRanges.map((pr) => (
                  <button
                    key={pr.id}
                    onClick={() => setPriceRange(pr.id)}
                    className={`w-full p-2 rounded-xl text-xs font-semibold text-left flex items-center justify-between transition-colors cursor-pointer ${
                      priceRange === pr.id
                        ? 'bg-[#5C1D2E] text-white'
                        : 'text-[#4A3238] hover:bg-[#FAF3EF]'
                    }`}
                  >
                    <span>{pr.label}</span>
                    {priceRange === pr.id && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {isMobileFilterOpen && (
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl"
              >
                Apply Filters ({filteredProducts.length} results)
              </button>
            )}
          </div>

          {/* Product Grid Area (9 cols) */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#EADBCE] p-12 text-center">
                <Search className="w-12 h-12 mx-auto text-[#CBB2A6] mb-3 opacity-60" />
                <h3 className="text-lg font-serif font-bold text-[#3E1120]">No pieces match your filters</h3>
                <p className="text-xs text-[#7A5B64] mt-1 max-w-sm mx-auto">
                  Try clearing some filter criteria or explore our bespoke custom design studio.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-5 px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  gridCols === 3
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
