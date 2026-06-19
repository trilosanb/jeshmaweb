import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RefreshCw, AlertCircle, Layers, ChevronDown, Check, Pill } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Products({ onOpenInquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDosage, setSelectedDosage] = useState("All");
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

  // Sync category filter from URL search query parameter (e.g. ?category=Liver Care)
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory("All");
    }
  }, [searchParams]);

  // Click outside handler for dropdown close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isCategoryDropdownOpen && !event.target.closest('#category-dropdown-container')) {
        setIsCategoryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isCategoryDropdownOpen]);

  // Extract unique categories and dosage forms for dynamic filter listings
  const categories = ["All", ...new Set(products.map(p => p.category))];
  const dosages = ["All", "Tablet", "Capsule", "Syrup", "Injection"];

  // Filter products based on search queries, category selections, and dosage types
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.composition.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    
    // Custom match for dosage forms
    const matchesDosage = selectedDosage === "All" || 
      product.dosageForm.toLowerCase().includes(selectedDosage.toLowerCase());

    return matchesSearch && matchesCategory && matchesDosage;
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedDosage("All");
    setSearchParams({});
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      
      {/* 1. Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-brand-dark to-slate-950 px-4 py-20 sm:px-6 lg:px-8 text-white border-b border-slate-800/80">
        {/* Glowing decorative backdrops */}
        <div className="absolute inset-0 bg-[radial-gradient(#24a148_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        <div className="absolute -right-32 -top-32 w-[400px] h-[400px] rounded-full bg-brand-green/10 blur-[100px] animate-pulse" />
        <div className="absolute -left-32 -bottom-32 w-[400px] h-[400px] rounded-full bg-brand-blue/10 blur-[100px] animate-pulse-glow" />

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green/15 border border-brand-green/30 px-3.5 py-1 text-xs font-bold text-brand-green tracking-wide uppercase">
                <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                Therapeutic Database
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                Scientific Formulations Portfolio
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Search and filter our comprehensive catalog of 12 finalized ethical pharmaceutical products. Select any formulation to review chemical compositions, clinical usages, and pack profiles.
              </p>
            </div>

            {/* Right Content - Glowing Glassmorphic Medallion */}
            <div className="hidden lg:col-span-4 lg:flex justify-end relative">
              <div className="relative w-72 h-72 flex items-center justify-center overflow-visible">
                {/* Spinning decorative orbits */}
                <div className="absolute inset-4 rounded-full border border-dashed border-brand-green/30 animate-spin-slow" />
                <div className="absolute inset-10 rounded-full border border-dashed border-brand-blue/20 animate-spin-reverse-slow" />
                <div className="absolute w-40 h-40 rounded-full bg-brand-green/10 blur-2xl animate-pulse" />
                
                {/* Medallion */}
                <div className="relative w-44 h-44 rounded-3xl bg-slate-900/60 border border-slate-700/60 flex flex-col items-center justify-center p-6 shadow-2xl backdrop-blur-md animate-float">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/15 via-transparent to-brand-blue/15 rounded-3xl" />
                  <div className="rounded-2xl bg-gradient-to-br from-brand-green/20 to-brand-green/30 p-4 text-brand-green border border-brand-green/20 shadow-inner">
                    <Pill className="h-9 w-9" />
                  </div>
                  <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-300 uppercase mt-4 select-none">
                    QC Checked
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Catalog Control Center */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Search & Main Controls bar */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-center bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          
          {/* Left Controls: Search & Category Dropdown */}
          <div className="flex flex-col md:flex-row gap-4 items-center w-full lg:w-auto flex-1 max-w-3xl">
            {/* Real-time search engine */}
            <div className="relative w-full md:w-80 lg:w-96">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name or composition..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-11 pr-4 text-xs font-semibold outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-slate-50/50 hover:bg-slate-50 focus:bg-white transition-all"
              />
            </div>

            {/* Category Filter Dropdown */}
            <div className="relative w-full md:w-64" id="category-dropdown-container">
              <button
                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                className="flex items-center justify-between w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all focus:outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green"
              >
                <span className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-brand-green" />
                  <span className="truncate">{selectedCategory === "All" ? "All Categories" : selectedCategory}</span>
                </span>
                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${isCategoryDropdownOpen ? 'transform rotate-180' : ''}`} />
              </button>

              {isCategoryDropdownOpen && (
                <div className="absolute left-0 mt-2 w-full rounded-xl border border-slate-100 bg-white py-1.5 shadow-xl z-30 animate-slide-up">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => {
                        handleCategorySelect(cat);
                        setIsCategoryDropdownOpen(false);
                      }}
                      className={`flex items-center justify-between w-full px-4 py-2.5 text-left text-xs font-bold transition-colors ${
                        selectedCategory === cat
                          ? 'bg-green-50 text-brand-green font-extrabold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                      }`}
                    >
                      <span>{cat === "All" ? "All Categories" : cat}</span>
                      {selectedCategory === cat && <Check className="h-4 w-4 text-brand-green" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Controls: Dosage Selector and Reset Option */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0 justify-end">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-lg px-3 py-1.5 text-slate-600 text-xs font-semibold">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Dose Form:</span>
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              {dosages.map(dose => (
                <button
                  key={dose}
                  onClick={() => setSelectedDosage(dose)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all ${
                    selectedDosage === dose
                      ? 'bg-slate-900 border-slate-900 text-white font-bold'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  {dose}s
                </button>
              ))}
            </div>

            {(selectedCategory !== "All" || selectedDosage !== "All" || searchQuery !== "") && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors ml-auto lg:ml-0"
              >
                <RefreshCw className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* 3. Products List Output Grid */}
        <div className="mt-10">
          
          <div className="flex items-center justify-between mb-6">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Showing {filteredProducts.length} of {products.length} Formulations
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEnquire={onOpenInquiry}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center rounded-xl bg-white border border-slate-100 p-8 shadow-sm">
              <AlertCircle className="h-12 w-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-display font-bold text-brand-dark">No Formulations Match Your Query</h3>
              <p className="text-xs text-slate-500 mt-2 max-w-sm">
                Double-check your spelling, adjust active category tabs, or reset your search query to explore other chemical ranges.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 rounded-lg bg-slate-900 hover:bg-slate-800 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all"
              >
                Reset Selection Filters
              </button>
            </div>
          )}

        </div>

      </section>

    </div>
  );
}
