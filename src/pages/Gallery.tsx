import SectionTitle from '../components/SectionTitle';
import { motion } from 'motion/react';
import { useState, useMemo } from 'react';
import { galleryItems, galleryCategories } from '../data/gallery';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import OptimizedImage from '../components/OptimizedImage';
import SEO from '../components/SEO';

const Gallery = () => {
  const [filter, setFilter] = useState('সবগুলো');
  const [visibleItems, setVisibleItems] = useState(12);

  const categories = galleryCategories;

  const filteredGallery = useMemo(() => {
    return filter === 'সবগুলো'
      ? galleryItems
      : galleryItems.filter(item => item.category === filter);
  }, [filter]);

  const paginatedGallery = useMemo(() => {
    return filteredGallery.slice(0, visibleItems);
  }, [filteredGallery, visibleItems]);

  const loadMore = () => {
    setVisibleItems(prev => prev + 12);
  };

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO 
        title="ডিজাইন গ্যালারি - Rupkotha Handmade Design" 
        description="আমাদের তৈরি করা চমৎকার সব হ্যান্ডমেড এক্সেসরিজ এবং ড্রেস ডিজাইনের সংকলন দেখুন গ্যালারিতে।"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <SectionTitle
          title="ডিজাইন গ্যালারি"
          subtitle="আমাদের তৈরি কিছু চমৎকার ডিজাইনের সংকলন"
        />

        {/* Gallery Filters */}
        <div className="mb-20">
          <div className="flex flex-col items-center space-y-8">
            <div className="flex items-center space-x-3 text-[#BCAAA4]">
              <div className="w-8 h-[1px] bg-[#F5E8E5]" />
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#BCAAA4]">গ্যালারি ফিল্টার</span>
              <div className="w-8 h-[1px] bg-[#F5E8E5]" />
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setFilter(cat); setVisibleItems(12); }}
                  className={`px-8 py-3 rounded-[2px] text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border ${
                    filter === cat
                      ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/20 scale-105'
                      : 'bg-white text-[#706663] hover:border-primary/40 border-[#F5E8E5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {paginatedGallery.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 10) * 0.1 }}
              className="relative rounded-xl overflow-hidden group cursor-pointer border border-[#F5E8E5] shadow-sm hover:shadow-2xl transition-all duration-500 break-inside-avoid"
            >
              {item.productId ? (
                <Link to={`/products/${item.productId}`} aria-label={item.title}>
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    width={600}
                    height={800}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#332D2B]/90 via-[#332D2B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] block mb-2">
                        {item.category}
                      </span>
                      <h3 className="text-white text-xl font-bold font-serif mb-4 leading-tight">
                        {item.title}
                      </h3>
                      <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                        <Eye className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Simple Border Hover Effect */}
                  <div className="absolute inset-4 border border-white/20 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Link>
              ) : (
                <div className="relative">
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    width={600}
                    height={800}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#332D2B]/90 via-[#332D2B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                    <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em] block mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-white text-xl font-bold font-serif leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {filteredGallery.length > visibleItems && (
          <div className="mt-20 text-center">
            <button
              onClick={loadMore}
              className="px-12 py-5 bg-[#332D2B] text-white rounded-[4px] font-bold hover:scale-105 transition-all shadow-xl text-[10px] uppercase tracking-[0.3em]"
            >
              আরও দেখুন
            </button>
          </div>
        )}

        {filteredGallery.length === 0 && (
          <div className="text-center py-24 bg-[var(--color-surface)] rounded-xl border border-dashed border-[#F5E8E5]">
            <p className="text-[#BCAAA4] italic">বর্তমানে কোনো ছবি উপলব্ধ নেই।</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
