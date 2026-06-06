import { motion } from 'motion/react';
import { ArrowRight, Star, Heart, ShieldCheck, Truck, Sparkles, CheckCircle2, ChevronRight, Phone, MessageCircle, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { occasionCollectionData, customOrderImage, beforeAfterImages, heroImages, occasionImages } from '../data/sectionImages';
import OptimizedImage from '../components/OptimizedImage';
import SEO from '../components/SEO';
import { BUSINESS_NAME, WHATSAPP_LINKS } from '../constants';

const Home = () => {
  const featuredProducts = products.slice(0, 6);

  const categories = [
    { title: 'হেয়ার ব্যান্ড', icon: '🎀', count: '১২+ ডিজাইন' },
    { title: 'সাইড ক্লিপ', icon: '✨', count: '৮+ ডিজাইন' },
    { title: 'চুলের ক্লিপ', icon: '🌸', count: '১০+ ডিজাইন' },
    { title: 'চুমকি-পুঁতির কাজ', icon: '💎', count: 'পছন্দমতো' },
    { title: 'জামা-কাপড় ডিজাইন', icon: '👗', count: 'কাস্টমাইজড' },
    { title: 'বাচ্চাদের এক্সেসরিজ', icon: '🧸', count: '১৫+ ডিজাইন' },
    { title: 'পার্টি কালেকশন', icon: '👑', count: 'এক্সক্লুসিভ' },
    { title: 'কাস্টম অর্ডার', icon: '📝', count: 'আপনার পছন্দ' },
  ];

  return (
    <div className="pt-20 overflow-hidden">
      <SEO 
        title={`${BUSINESS_NAME} - কালারফুল হ্যান্ডমেড এক্সেসরিজ`}
        description="হেয়ার ব্যান্ড, সাইড ক্লিপ, জামা-কাপড়ের কাস্টম ডিজাইন এবং বাচ্চাদের এক্সেসরিজের প্রিমিয়াম হ্যান্ডমেড শপ।"
      />
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-[var(--color-surface)] py-20 lg:py-0">
        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-10 w-8 h-8 rounded-full bg-primary/10 blur-xl"
          />
          <motion.div
            animate={{ y: [0, 30, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-20 w-12 h-12 rounded-full bg-primary/20 blur-2xl"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-20 right-1/3 text-primary/20"
          >
            <Sparkles className="w-16 h-16" />
          </motion.div>
          <div className="absolute -left-10 top-1/2 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-15 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-primary/10 rounded-full text-[10px] font-bold tracking-widest uppercase mb-8 shadow-sm text-primary"
            >
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>{BUSINESS_NAME}-এ আপনাকে স্বাগতম</span>
            </motion.span>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#332D2B] leading-[1.15] mb-8 font-serif">
              হ্যান্ডমেড হেয়ার ব্যান্ড, ক্লিপ ও <span className="relative inline-block text-primary italic">
                চুমকি-পুঁতির ডিজাইনে
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#FCE4EC] -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span> সাজুন আরও সুন্দর
            </h1>
            
            <p className="text-lg text-[#706663] mb-12 max-w-xl leading-relaxed">
              আমাদের কাছে পাবেন রেডি হ্যান্ডমেড হেয়ার ব্যান্ড, সাইড ক্লিপ, চুলের ক্লিপ, বাচ্চাদের এক্সেসরিজ, জামা-কাপড়ের উপর চুমকি-পুঁতির কাজ এবং আপনার পছন্দ অনুযায়ী কাস্টম ডিজাইন করার সুবিধা।
            </p>

            {/* Trust/Feature Badges */}
            <div className="flex flex-wrap gap-3 mb-10">
              {['রেডি কালেকশন', 'কাস্টম অর্ডার', 'ড্রেস ম্যাচিং ডিজাইন', 'গিফট আইটেম'].map((badge) => (
                <div key={badge} className="px-4 py-1.5 bg-white border border-[#F5E8E5] rounded-full text-[10px] font-bold text-[#BCAAA4] uppercase tracking-widest shadow-sm flex items-center">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                  {badge}
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/products"
                className="px-10 py-5 bg-primary text-white rounded-[4px] font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all text-center flex items-center justify-center group"
              >
                রেডি কালেকশন দেখুন
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/custom-order"
                className="px-10 py-5 bg-white text-[#332D2B] border border-[#F5E8E5] rounded-[4px] font-bold hover:bg-[var(--color-surface)] transition-all text-center shadow-lg shadow-black/5"
              >
                কাস্টম অর্ডার করুন
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4 relative">
              <div className="space-y-4 pt-12">
                <motion.div 
                   whileHover={{ y: -10 }}
                   className="rounded-xl overflow-hidden border-4 border-white shadow-2xl h-64"
                >
                  <OptimizedImage 
                    src={heroImages.banner1}
                    alt="হ্যান্ডমেড প্রোডাক্ট ডিজাইন - প্রধান ব্যানার" 
                    className="w-full h-full object-cover" 
                    width={400}
                    height={600}
                    loading="eager"
                    fetchPriority="high"
                  />
                </motion.div>
                <motion.div 
                   whileHover={{ y: -10 }}
                   className="rounded-xl overflow-hidden border-4 border-white shadow-2xl h-48 bg-[#FCE4EC] flex items-center justify-center p-6 text-center"
                >
                  <p className="font-serif italic text-primary text-xl">"আপনার পছন্দ, আমাদের সৃষ্টি"</p>
                </motion.div>
              </div>
              <div className="space-y-4">
                <motion.div 
                   whileHover={{ y: -10 }}
                   className="rounded-xl overflow-hidden border-4 border-white shadow-2xl h-48"
                >
                  <OptimizedImage 
                    src={heroImages.banner2}
                    alt="হ্যান্ডমেড এক্সেসরিজ ২" 
                    className="w-full h-full object-cover" 
                    width={400}
                    height={400}
                  />
                </motion.div>
                <motion.div 
                   whileHover={{ y: -10 }}
                   className="rounded-xl overflow-hidden border-4 border-white shadow-2xl h-80"
                >
                  <OptimizedImage 
                    src={heroImages.banner3}
                    alt="হ্যান্ডমেড এক্সেসরিজ ৩" 
                    className="w-full h-full object-cover" 
                    width={400}
                    height={800}
                  />
                </motion.div>
              </div>
            </div>
            
            {/* Soft decorative circles */}
            <div className="absolute -z-10 -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Category Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-15">
          <SectionTitle
            title="ক্যাটাগরি সমূহ"
            subtitle="আমাদের বৈচিত্র্যময় সব কালেকশন যা আপনার সৌন্দর্য বাড়িয়ে দেবে বহুগুণ"
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="p-8 rounded-xl bg-[var(--color-surface)] border border-[#F5E8E5] text-center group cursor-pointer hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm border border-primary/5 group-hover:scale-110 transition-transform duration-500">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-[#332D2B] mb-2 font-serif group-hover:text-primary transition-colors">{cat.title}</h3>
                <p className="text-[10px] text-[#BCAAA4] font-bold uppercase tracking-[0.2em]">{cat.count}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Occasion Based Collection */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-6 md:px-15">
          <SectionTitle
            title="বিশেষ দিনের জন্য বিশেষ কালেকশন"
            subtitle="প্রতিটি উৎসব হোক আরও আনন্দময় আমাদের বিশেষ ডিজাইনে"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'জন্মদিন', img: occasionImages.birthday, desc: 'বাচ্চাদের জন্মদিনের স্পেশাল হেয়ার ব্যান্ড ও এক্সেসরিজ' },
              { title: 'ঈদ কালেকশন', img: occasionImages.eid, desc: 'ঈদের নতুন জামার সাথে মিলিয়ে চমৎকার সব হ্যান্ডমেড ডিজাইন' },
              { title: 'বিয়ে ও গায়ে হলুদ', img: occasionImages.wedding, desc: 'হলুদ বা বিয়ের অনুষ্ঠানের জন্য আকর্ষণীয় জুয়েলারি ও ক্লিপ' },
              { title: 'পার্টি ও প্রোগ্রাম', img: occasionImages.party, desc: 'যেকোনো পার্টি বা স্কুল প্রোগ্রামের জন্য মানানসই ডিজাইন' },
              { title: 'গিফট বক্স', img: occasionImages.gift, desc: 'প্রিয়জনকে উপহার দিতে আমাদের সুন্দর গিফট প্যাকেজ' },
              { title: 'ফ্যামিলি কম্বো', img: occasionImages.familyCombo, desc: 'মা ও মেয়ের জন্য একই ডিজাইনের ম্যাচিং এক্সেসরিজ' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative h-80 rounded-xl overflow-hidden shadow-xl"
              >
                <OptimizedImage 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                  width={600}
                  height={800}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white mb-2 font-serif">{item.title}</h3>
                  <p className="text-white/80 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Match With Dress Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-15">
          <div className="bg-[#332D2B] rounded-3xl overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 0 L100 0 L100 100 Z" fill="currentColor" />
              </svg>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="p-12 md:p-20">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-bold text-primary uppercase tracking-widest mb-8"
                >
                  Custom Matching Services
                </motion.span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 font-serif leading-tight">
                  আপনার জামার কালারের সাথে <br />
                  <span className="text-primary italic">মিলিয়ে তৈরি করা হয়</span>
                </h2>
                <p className="text-white/70 text-lg mb-12 leading-relaxed text-sm">
                   {BUSINESS_NAME} এ আপনার জামার কাপড় বা রঙ্গের সাথে মিলিয়ে হেয়ার ব্যান্ড, ক্লিপ ও অন্যান্য এক্সেসরিজ আমরা যত্ন সহকারে তৈরি করে দিই। এতে আপনার সাজ হবে একদম নিখুঁত ও অনন্য।
                </p>
                <Link
                  to="/custom-order"
                  className="px-10 py-5 bg-primary text-white rounded-[4px] font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all text-center inline-flex items-center group uppercase text-xs tracking-widest"
                >
                  বিস্তারিত জানুন
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="h-full relative min-h-[400px] overflow-hidden">
                <OptimizedImage 
                  src={customOrderImage}
                  alt="ড্রেস ম্যাচিং ডিজাইন" 
                  className="absolute inset-0 w-full h-full object-cover"
                  width={1000}
                  height={800}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-primary/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Handmade Trust Section */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-6 md:px-15 text-center">
          <SectionTitle
            title="হাতে তৈরি ভালোবাসার ছোঁয়া"
            subtitle="প্রতিটি ডিজাইন ইউনিক এবং প্রতিটি কাজেই থাকে আমাদের আলাদা যত্ন"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
            <div className="p-10 bg-white rounded-2xl shadow-xl border border-[#F5E8E5] group">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#332D2B] mb-4 font-serif">শতভাগ নিবেদিত</h3>
              <p className="text-[#706663] text-sm leading-relaxed">আমরা প্রতিটি ডিজাইন হাতে তৈরি করি, তাই কোয়ালিটির ব্যাপারে আমরা শতভাগ নিশ্চিত।</p>
            </div>
            <div className="p-10 bg-white rounded-2xl shadow-xl border border-[#F5E8E5] group">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#332D2B] mb-4 font-serif">সেরা উপদান</h3>
              <p className="text-[#706663] text-sm leading-relaxed">সেরা মানের পুঁতি, চুমকি ও ফ্যাব্রিক ব্যবহার করা হয় যা দীর্ঘদিন নতুনের মতো থাকে।</p>
            </div>
            <div className="p-10 bg-white rounded-2xl shadow-xl border border-[#F5E8E5] group">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#332D2B] mb-4 font-serif">অনন্য ডিজাইন</h3>
              <p className="text-[#706663] text-sm leading-relaxed">একই ডিজাইন বারবার করার চেয়ে আমরা সবসময় নতুন কিছু করার চেষ্টা করি।</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Designs Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-15">
          <SectionTitle
            title="সেরা কিছু ডিজাইন"
            subtitle="আমাদের সবচেয়ে জনপ্রিয় ও ট্রেন্ডি হ্যান্ডমেড কালেকশন"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-20 text-center">
            <Link
              to="/products"
              className="inline-flex items-center px-12 py-6 bg-[#332D2B] text-white rounded-[4px] font-bold hover:scale-105 transition-all group tracking-[0.3em] text-[10px] uppercase shadow-2xl"
            >
              সবগুলো ডিজাইন দেখুন
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Order CTA / How it works */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-6 md:px-15">
          <div className="bg-white p-12 md:p-24 rounded-3xl shadow-xl border border-[#F5E8E5] relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-[#332D2B] mb-8 font-serif leading-tight">
                ছবি পাঠান, ডিজাইন বলুন, <br />
                <span className="text-primary italic">আমরা তৈরি করে দিই!</span>
              </h2>
              <p className="text-[#706663] text-lg">আপনার কাছে কোনো ছবি থাকলে বা নির্দিষ্ট কোনো আইডিয়া থাকলে আমাদের জানান।</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              {[
                { step: '০১', title: 'ছবি পাঠান', desc: 'আপনার পছন্দের ডিজাইনের ছবি হোয়াটসঅ্যাপে পাঠান' },
                { step: '০২', title: 'আলোচনা করুন', desc: 'কালার, সাইজ ও মূল্য নিয়ে আমাদের সাথে কথা বলুন' },
                { step: '০৩', title: 'অর্ডার কনফার্ম', desc: 'পছন্দ হলে অর্ডার কনফার্ম করুন, আমরা কাজ শুরু করবো' }
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-6xl font-serif font-bold text-primary/10 mb-6">{item.step}</div>
                  <h4 className="text-xl font-bold text-[#332D2B] mb-4 font-serif">{item.title}</h4>
                  <p className="text-sm text-[#706663] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-20 flex justify-center">
              <a 
                href={WHATSAPP_LINKS.GENERAL}
                className="px-14 py-6 bg-[#25D366] text-white rounded-[4px] font-bold shadow-xl hover:scale-105 transition-all text-xs tracking-[0.2em] uppercase flex items-center group"
              >
                <MessageCircle className="mr-3 w-5 h-5 group-hover:rotate-12 transition-transform" />
                মেসেজ দিন (WhatsApp)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Order Highlight Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="rounded-xl overflow-hidden shadow-2xl relative z-10 border-8 border-white">
               <OptimizedImage 
                 src={customOrderImage}
                 alt="হ্যান্ডমেড প্রসেস" 
                 className="w-full h-[500px] object-cover"
                 width={1000}
                 height={1000}
               />
               <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
             </div>
             {/* Large numbers/background text */}
             <div className="absolute -top-10 -left-10 text-[12rem] font-serif font-bold text-primary/5 select-none leading-none -z-10">
               01
             </div>
          </motion.div>

          <div>
             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#332D2B] mb-8 font-serif">
                আপনার পছন্দের ডিজাইন <br />
                <span className="text-primary italic">আমরা তৈরি করে দিই</span>
             </h2>
             <p className="text-lg text-[#706663] mb-12">আপনার মনের মতো ডিজাইন শেয়ার করুন, আমরা নিখুঁতভাবে তা বাস্তবে রূপ দেবো। প্রতিটি কাজের পেছনে থাকে আপনার রুচি ও আমাদের যত্ন।</p>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               {[
                 { title: 'পছন্দের কালার', desc: 'আপনার পছন্দের রঙ অনুযায়ী ডিজাইন' },
                 { title: 'ম্যাচিং ডিজাইন', desc: 'আপনার জামার সাথে ম্যাচ করে কাজ' },
                 { title: 'রেফারেন্স অনুযায়ী কাজ', desc: 'আপনার দেয়া ছবি দেখে নিখুঁত কাজ' },
                 { title: 'স্পেশাল ডিজাইন', desc: 'জন্মদিন, ঈদ ও বিয়ের জন্য স্পেশাল' }
               ].map((item, idx) => (
                 <div key={idx} className="flex items-start space-x-4">
                   <div className="p-2 bg-primary/10 rounded-full mt-1">
                     <CheckCircle2 className="w-5 h-5 text-primary" />
                   </div>
                   <div>
                     <h4 className="font-bold text-[#4A4341] mb-1">{item.title}</h4>
                     <p className="text-sm text-[#706663]">{item.desc}</p>
                   </div>
                 </div>
               ))}
             </div>
             
             <Link
               to="/custom-order"
               className="mt-12 inline-flex items-center px-10 py-5 bg-primary text-white rounded-[4px] font-bold hover:scale-105 transition-all group tracking-widest text-xs uppercase"
             >
               কাস্টম অর্ডার রিকুয়েস্ট
               <ChevronRight className="ml-2 w-4 h-4" />
             </Link>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-24 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-6 md:px-15">
          <SectionTitle
            title="সাধারণ থেকে আকর্ষণীয়"
            subtitle="আমাদের ছোঁয়ায় পরিবর্তন"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="bg-white p-8 rounded-xl shadow-xl border border-[#F5E8E5] relative"
            >
              <div className="absolute top-6 left-6 px-4 py-1.5 bg-gray-400 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">আগে (Before)</div>
              <OptimizedImage 
                src={beforeAfterImages.before}
                alt="ডিজাইনের আগে" 
                className="w-full h-80 object-cover rounded-lg mb-8 grayscale opacity-70"
                width={800}
                height={600}
              />
              <h3 className="text-2xl font-bold text-gray-400 font-serif italic">সাধারণ ও সাধারণ ডিজাইন</h3>
            </motion.div>

            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="bg-white p-8 rounded-xl shadow-2xl border-2 border-primary/20 relative"
            >
              <div className="absolute top-6 left-6 px-4 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">পরে (After)</div>
              <OptimizedImage 
                src={beforeAfterImages.after}
                alt="ডিজাইনের পরে" 
                className="w-full h-80 object-cover rounded-lg mb-8"
                width={800}
                height={600}
              />
              <h3 className="text-2xl font-bold text-primary font-serif">আমাদের কারুকার্যে আকর্ষণীয় রূপ</h3>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-15">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { icon: <Heart className="w-8 h-8" />, title: 'নিখুঁত কাজ', desc: 'হাতে তৈরি প্রতিটি পণ্যে থাকে নিখুঁত ফিনিশিং।' },
              { icon: <Sparkles className="w-8 h-8" />, title: 'কাস্টম ডিজাইন', desc: 'আপনার পছন্দ ও রুচি অনুযায়ী এক্সক্লুসিভ ডিজাইন।' },
              { icon: <CheckCircle2 className="w-8 h-8" />, title: 'সেরা ফিনিশিং', desc: 'আমরা মানের ব্যাপারে কোনো আপোষ করি না।' },
              { icon: <ShieldCheck className="w-8 h-8" />, title: 'সাশ্রয়ী দাম', desc: 'নিখুঁত কাজের নিশ্চয়তা ও সাশ্রয়ী বাজেটে পন্য।' },
              { icon: <Truck className="w-8 h-8" />, title: 'আলাদা কালেকশন', desc: 'বাচ্চা ও বড়দের জন্য আলাদা ও চমৎকার কালেকশন।' },
              { icon: <Settings className="w-8 h-8 flex text-primary" />, title: 'অর্ডার কাস্টমাইজেশন', desc: 'আপনার প্রয়োজন অনুযায়ী ডিজাইন পরিবর্তন সম্ভব।' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="p-10 rounded-xl bg-[var(--color-surface)] border border-primary/5 hover:border-primary/20 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary mb-8 shadow-sm border border-primary/5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#4A4341] mb-3 font-serif">{feature.title}</h3>
                <p className="text-sm text-[#706663] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-[#332D2B] rounded-[4px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            
            <h2 className="text-4xl md:text-6xl font-bold mb-10 font-serif leading-tight">
               আপনার পছন্দের ডিজাইনটি <br />
               আজই অর্ডার করুন
            </h2>
            <p className="text-lg text-primary mb-12 italic max-w-2xl mx-auto tracking-[0.3em] text-[10px] font-bold uppercase">
               নিখুঁত কারুকাজ ও চমৎকার ডিজাইনের নিশ্চয়তা
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <Link 
                to="/contact" 
                className="px-14 py-6 bg-primary text-white rounded-[2px] font-bold shadow-2xl hover:scale-105 transition-all text-[10px] uppercase tracking-[0.2em] flex items-center justify-center group w-full sm:w-auto"
              >
                যোগাযোগ করুন
                <Phone className="ml-3 w-4 h-4" />
              </Link>
              <a 
                href={WHATSAPP_LINKS.GENERAL}
                className="px-14 py-6 bg-white text-[#332D2B] rounded-[2px] font-bold hover:bg-white/90 transition-all text-[10px] uppercase tracking-[0.2em] flex items-center justify-center w-full sm:w-auto"
              >
                হোয়াটসঅ্যাপ
                <MessageCircle className="ml-3 w-4 h-4 text-[#25D366]" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

