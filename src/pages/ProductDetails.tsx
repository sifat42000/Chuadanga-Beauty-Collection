import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { motion } from 'motion/react';
import { MessageCircle, ArrowLeft, Star, Clock, ShieldCheck, ChevronRight, Phone, Sparkles, Send, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import OptimizedImage from '../components/OptimizedImage';
import SEO from '../components/SEO';
import { WHATSAPP_LINKS, SOCIAL_LINKS } from '../constants';

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="pt-40 pb-24 text-center min-h-screen bg-[var(--color-surface)]">
        <SEO title="পণ্যটি পাওয়া যায়নি" description="দুঃখিত, এই হ্যান্ডমেড প্রোডাক্টটি আমাদের সার্ভারে পাওয়া যায়নি।" />
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white p-12 rounded-xl shadow-xl max-w-lg mx-auto border border-[#F5E8E5]"
        >
          <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-10 h-10 text-primary/40" />
          </div>
          <h2 className="text-3xl font-bold text-[#332D2B] mb-4 font-serif">দুঃখিত, পণ্যটি পাওয়া যায়নি!</h2>
          <p className="text-[#706663] mb-10 leading-relaxed uppercase tracking-widest text-xs font-bold opacity-60">আমাদের কালেকশন থেকে অন্য কোনো চমৎকার ডিজাইন বেছে নিন</p>
          <Link to="/products" className="inline-flex items-center px-10 py-5 bg-primary text-white rounded-[4px] font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20 hover:scale-105 transition-all">
            সবগুলো ডিজাইন দেখুন
            <ChevronRight className="ml-2 w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const messengerUrl = SOCIAL_LINKS.FACEBOOK;
  const isNumericPrice = /^\d+$/.test(product.price);

  return (
    <div className="pt-32 pb-24 bg-white">
      <SEO 
        title={product.name} 
        description={product.shortDescription}
        type="article"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <Link
          to="/products"
          className="inline-flex items-center text-[#BCAAA4] hover:text-primary mb-16 transition-all group text-[10px] font-bold uppercase tracking-[0.3em]"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-2 group-hover:-translate-x-1 transition-transform" />
          কালেকশনে ফিরে যান
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="rounded-[4px] overflow-hidden shadow-2xl bg-[var(--color-surface)] p-4 border border-[#F5E8E5]">
              <OptimizedImage
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                width={800}
                height={1000}
                loading="eager"
                fetchPriority="high"
              />
            </div>
            
            <div className="absolute top-10 left-10">
              <span className="bg-white/95 backdrop-blur-md px-6 py-2.5 rounded-[2px] shadow-2xl text-[9px] font-bold text-primary border border-primary/10 uppercase tracking-[0.3em]">
                {product.category}
              </span>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current mr-0.5" />
                  ))}
                </div>
                <span className="text-[9px] text-[#BCAAA4] uppercase tracking-[0.3em] font-bold ml-3 pt-0.5">Premium Artisan Grade</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-[#332D2B] mb-8 font-serif leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-6">
                <p className="text-3xl md:text-5xl font-bold text-primary font-serif">
                  {isNumericPrice && "৳"}{product.price}
                </p>
                <div className="h-10 w-[1px] bg-[#F5E8E5]" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-[#BCAAA4] font-bold uppercase tracking-widest leading-none mb-1">Status</span>
                  <span className="text-[10px] text-[#332D2B] font-bold uppercase tracking-widest">In Stock / Custom</span>
                </div>
              </div>
            </div>

            <div className="space-y-10 text-[#706663]">
              <p className="text-xl italic font-serif leading-relaxed text-[#4A4341] border-l-4 border-primary/20 pl-8">
                "{product.shortDescription}"
              </p>
              <p className="text-base leading-relaxed font-light text-sm">
                {product.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-[#F5E8E5]">
                <div className="space-y-5">
                  <div className="flex items-center space-x-3">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-bold text-[#332D2B] uppercase tracking-widest">উপাদান ও কালার</span>
                  </div>
                  <div className="space-y-2 pl-7 text-xs">
                    <p className="text-sm"><span className="text-[#BCAAA4] uppercase text-[9px] font-bold tracking-widest mr-2">Materials:</span> {product.materials.join(', ')}</p>
                    <p className="text-sm"><span className="text-[#BCAAA4] uppercase text-[9px] font-bold tracking-widest mr-2">Color:</span> {product.colors.join(', ')}</p>
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-bold text-[#332D2B] uppercase tracking-widest">ডেলিভারি তথ্য</span>
                  </div>
                  <div className="space-y-2 pl-7 text-xs">
                    <p className="text-sm"><span className="text-[#BCAAA4] uppercase text-[9px] font-bold tracking-widest mr-2">Time:</span> {product.deliveryTime}</p>
                    <p className="text-sm"><span className="text-[#BCAAA4] uppercase text-[9px] font-bold tracking-widest mr-2">Occasion:</span> {product.occasion}</p>
                  </div>
                </div>
              </div>

              {product.customizable && (
                <div className="py-5 px-8 bg-primary/[0.03] border border-primary/10 rounded-[2px] flex items-center space-x-4">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <p className="text-[9px] font-bold text-primary uppercase tracking-[0.3em]">এই ডিজাইনটি আপনার ড্রেসের সাথে মিলিয়ে কাস্টমাইজ করা সম্ভব</p>
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="space-y-5 pt-6">
              <a
                href={WHATSAPP_LINKS.PRODUCT(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-7 bg-primary text-white rounded-[2px] font-bold uppercase tracking-[0.4em] text-[10px] flex items-center justify-center space-x-4 hover:scale-[1.01] transition-all duration-500 shadow-2xl shadow-primary/30 group"
              >
                <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                <span>WhatsApp এ অর্ডার করুন</span>
              </a>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <a
                  href={messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-6 bg-[#0084FF] text-white rounded-[2px] font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center space-x-3 hover:opacity-90 transition-all shadow-xl shadow-blue-500/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Messenger</span>
                </a>
                <Link
                  to="/custom-order"
                  className="py-6 bg-[#332D2B] text-white rounded-[2px] font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center space-x-3 hover:bg-black transition-all shadow-xl"
                >
                  <Send className="w-4 h-4" />
                  <span>Custom Order</span>
                </Link>
              </div>
            </div>
            
            <div className="mt-12 flex items-center space-x-5 text-[#BCAAA4]">
              <ShieldCheck className="w-5 h-5 text-primary/40" />
              <p className="text-[9px] font-bold uppercase tracking-[0.3em]">১০০% নিরাপদ ডেলিভারি ও প্রিমিয়াম কোয়ালিটি নিশ্চিত</p>
            </div>
          </motion.div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-40 pt-32 border-t border-[#F5E8E5]">
            <SectionTitle
              title="একই ধরনের ডিজাইন"
              subtitle="এই ক্যাটাগরির আরও কিছু চমৎকার ডিজাইন দেখে নিন যা আপনার পছন্দ হতে পারে।"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <div className="mt-20 text-center">
              <Link
                to="/products"
                className="inline-flex items-center text-primary font-bold text-[10px] uppercase tracking-[0.4em] hover:opacity-70 group transition-all"
              >
                সবগুলো ডিজাইন দেখুন
                <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;

