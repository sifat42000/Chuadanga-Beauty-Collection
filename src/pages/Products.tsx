import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { products, productCategories } from '../data/products';
import { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
import SEO from '../components/SEO';

const Products = () => {
  const [filter, setFilter] = useState('সবগুলো');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [visibleItems, setVisibleItems] = useState(8);

  const categories = productCategories;

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setVisibleItems(8); // Reset visible items on search
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = filter === 'সবগুলো' || product.category === filter;
      const matchesSearch = product.name.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                          product.category.toLowerCase().includes(debouncedSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [filter, debouncedSearch]);

  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleItems);
  }, [filteredProducts, visibleItems]);

  const loadMore = () => {
    setVisibleItems(prev => prev + 8);
  };

  return (
    <div className="pt-32 pb-24 bg-[var(--color-surface)] min-h-screen">
      <SEO 
        title="আমাদের কালেকশন - Rupkotha Handmade Design" 
        description="হেয়ার ব্যান্ড, সাইড ক্লিপ, এবং ট্র্যাডিশনাল হ্যান্ডমেড এক্সেসরিজের সকল ডিজাইন দেখুন এখানে।"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <SectionTitle
          title="আমাদের সকল ডিজাইন"
          subtitle="আপনার পছন্দের ডিজাইনটি খুঁজে নিতে ফিল্টার ব্যবহার করুন"
        />

        {/* Search and Filter Section */}
        <div className="mb-20 space-y-12">
          <div className="relative max-w-2xl mx-auto group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary w-5 h-5 group-focus-within:scale-110 transition-transform duration-500" aria-hidden="true" />
            <input
              type="text"
              placeholder="পছন্দের ডিজাইন খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-6 bg-white border border-[#F5E8E5] rounded-[4px] shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/5 focus:outline-none transition-all placeholder-[#BCAAA4] text-sm font-medium"
              aria-label="পছন্দের ডিজাইন খুঁজুন"
            />
          </div>

          <div className="flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-3 text-[#BCAAA4]">
              <div className="w-8 h-[1px] bg-[#F5E8E5]" />
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#BCAAA4]">ক্যাটাগরি অনুযায়ী দেখুন</span>
              <div className="w-8 h-[1px] bg-[#F5E8E5]" />
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setFilter(cat); setVisibleItems(8); }}
                  className={`px-8 py-3 rounded-[2px] text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border ${
                    filter === cat
                      ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/20 scale-105'
                      : 'bg-white text-[#706663] hover:bg-primary/5 hover:border-primary/40 border-[#F5E8E5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {paginatedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {filteredProducts.length > visibleItems && (
              <div className="mt-20 text-center">
                <button
                  onClick={loadMore}
                  className="px-12 py-5 bg-[#332D2B] text-white rounded-[4px] font-bold hover:scale-105 transition-all shadow-xl text-[10px] uppercase tracking-[0.3em]"
                >
                  আরও ডিজাইন দেখুন
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-32 bg-white rounded-xl border border-[#F5E8E5] shadow-sm">
            <div className="w-20 h-20 bg-[var(--color-surface)] rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-[#BCAAA4]" />
            </div>
            <h3 className="text-xl font-bold text-[#4A4341] mb-2 font-serif">কোনো ফলাফল পাওয়া যায়নি</h3>
            <p className="text-[#BCAAA4] text-sm italic">অনুগ্রহ করে অন্য কোনো শব্দ দিয়ে লিখে দেখুন বা ফিল্টার পরিবর্তন করুন।</p>
            <button 
              onClick={() => {setFilter('সবগুলো'); setSearchQuery('');}}
              className="mt-8 text-primary font-bold text-xs uppercase tracking-widest hover:underline"
            >
              সবগুলো ডিজাইন দেখুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
