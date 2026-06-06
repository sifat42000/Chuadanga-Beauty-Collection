import SectionTitle from '../components/SectionTitle';
import OptimizedImage from '../components/OptimizedImage';
import { motion } from 'motion/react';
import { Heart, Sparkles, ShieldCheck, Users } from 'lucide-react';
import { bannerImages } from '../data/sectionImages';
import SEO from '../components/SEO';
import { BUSINESS_NAME, ADDRESS } from '../constants';

const About = () => {
  return (
    <div className="pt-20 overflow-hidden">
      <SEO 
        title={`আমাদের সম্পর্কে - ${BUSINESS_NAME}`} 
        description={`${BUSINESS_NAME} এর গল্প ও আমাদের পথচলা। আমরা বিশ্বাস করি নিখুঁত কারুকাজ ও শিল্পে।`}
      />
      {/* Page Hero */}
      <section className="bg-[var(--color-surface)] py-40 px-6 md:px-15 relative text-center">
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-primary/10 rounded-full text-[10px] font-bold tracking-widest uppercase mb-8 shadow-sm text-primary"
          >
            <Sparkles className="w-3 h-3" />
            <span>আমাদের গল্প ও পথচলা</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-[#332D2B] mb-10 font-serif leading-tight"
          >
            সৃজনশীলতা এবং ভালোবাসার <br />
            <span className="text-primary italic">এক অনন্য যাত্রা</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-[#706663] leading-relaxed max-w-2xl mx-auto font-light"
          >
            হাতে তৈরি ছোট ছোট ডিজাইনে আমরা যোগ করি ভালোবাসা, রুচি ও সৌন্দর্য। প্রতিটি কারুকাজ আমাদের কাছে এক একটি শিল্প যা আমরা তিল তিল করে গড়ে তুলি।
          </motion.p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </section>

      {/* Brand Story Section */}
      <section className="py-32 bg-white px-6 md:px-15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[4px] overflow-hidden shadow-2xl relative z-10 p-4 bg-white border border-[#F5E8E5]">
              <OptimizedImage
                src={bannerImages.about}
                alt="Our Workshop"
                className="w-full h-[650px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                width={800}
                height={1000}
              />
            </div>
            <div className="absolute -bottom-12 -right-12 bg-[#332D2B] text-white p-12 rounded-[4px] shadow-2xl hidden md:block z-20">
              <p className="text-5xl font-bold font-serif italic text-primary">১০০%</p>
              <p className="text-white/40 text-[9px] font-bold uppercase tracking-[0.3em] mt-3">Personal Care & Ethics</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em]">Our Vision</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#332D2B] font-serif leading-tight">
                আপনার আস্থার <br />
                <span className="text-primary italic">এক অনন্য নাম</span>
              </h2>
            </div>
            <div className="space-y-8 text-lg text-[#706663] leading-relaxed font-light">
              <p>
                {BUSINESS_NAME} এর শুরু হয়েছিল মূলত ছোট ছোট শৌখিন কাজ করার ইচ্ছা থেকে। আমরা বিশ্বাস করি, একটি সাধারণ জিনিসও অসাধারণ হয়ে উঠতে পারে যদি তাতে নিপুণ হাতের ছোঁয়া এবং ভালোবাসা থাকে।
              </p>
              <p className="border-l-2 border-primary/20 pl-8 py-2 italic font-serif">
                "আমরা শুধু পণ্য তৈরি করি না, আমরা আপনার ব্যক্তিত্বের সাথে মিশে থাকা সৌন্দর্যকে ফুটিয়ে তোলার চেষ্টা করি।"
              </p>
              <p>
                প্রতিটি হেয়ার ব্যান্ড, চুলের ক্লিপ, বা জামা-কাপড়ের কাস্টম ডিজাইন—আমরা তৈরি করি অত্যন্ত যত্ন সহকারে। চুমকি, পুঁতি, রঙিন সুতো এবং পাথরের নিখুঁত সমন্বয়ে আমরা আপনার সৌন্দর্যকে আরও বাড়িয়ে তুলতে কাজ করি। আমাদের অবস্থান এখন {ADDRESS} এ।
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-[#F5E8E5]">
              <div>
                <p className="text-3xl font-bold text-[#332D2B] font-serif">৫০০+</p>
                <p className="text-[9px] text-[#BCAAA4] font-bold uppercase tracking-widest mt-1">সফল ডেলিভারি</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#332D2B] font-serif">১০০%</p>
                <p className="text-[9px] text-[#BCAAA4] font-bold uppercase tracking-widest mt-1">গ্রাহক সন্তুষ্টি</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Work Process */}
      <section className="py-24 bg-[var(--color-surface)] px-6 md:px-15">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            title="কাজ করার প্রক্রিয়া"
            subtitle="কিভাবে আমরা আপনার পছন্দের ডিজাইনটি তৈরি করি"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { id: '০১', title: 'ডিজাইন নির্বাচন', desc: 'আপনি আমাদের কালেকশন থেকে বা নিজের পছন্দমতো ডিজাইন দেখান।' },
              { id: '০২', title: 'কনফার্মেশন', desc: 'আমরা কালার, ম্যাটেরিয়াল ও বাজেট নিয়ে বিস্তারিত কথা বলে অর্ডার কনফার্ম করি।' },
              { id: '০৩', title: 'হাতে তৈরি কাজ', desc: 'আমাদের দক্ষ কারিগর অত্যন্ত যত্নের সাথে আপনার ডিজাইনটি তৈরি করে।' },
              { id: '০৪', title: 'ডেলিভারি', desc: 'নিখুঁত ফিনিশিং চেক করার পর আমরা দ্রুত ডেলিভারি নিশ্চিত করি।' },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-xl border border-[#F5E8E5] relative pt-16 group hover:border-primary/30 transition-all"
              >
                <div className="absolute top-0 left-8 -translate-y-1/2 text-6xl font-serif font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                  {step.id}
                </div>
                <h3 className="text-xl font-bold text-[#4A4341] mb-4 font-serif">{step.title}</h3>
                <p className="text-sm text-[#706663] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white px-6 md:px-15">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <Heart className="w-8 h-8" />, title: 'যত্ন', desc: 'প্রতিটি কাজে থাকে আমাদের ব্যক্তিগত যত্ন ও ভালোবাসা।' },
              { icon: <Sparkles className="w-8 h-8" />, title: 'রুচি', desc: 'আধুনিক ও নান্দনিক রুচির বহিঃপ্রকাশ আমাদের প্রতিটি ডিজাইনে।' },
              { icon: <ShieldCheck className="w-8 h-8" />, title: 'নিখুঁত ফিনিশিং', desc: 'আমরা মানের ব্যাপারে কোনো ধরনের আপোষ করি না।' },
              { icon: <Users className="w-8 h-8" />, title: 'কাস্টমার সন্তুষ্টি', desc: 'আমাদের মূল লক্ষ্যই হলো আপনার মনের মতো ডিজাইন তৈরি করা।' },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-[var(--color-surface)] rounded-full flex items-center justify-center text-primary mx-auto mb-6 shadow-sm border border-primary/5">
                  {value.icon}
                </div>
                <h4 className="text-lg font-bold text-[#4A4341] mb-2 font-serif">{value.title}</h4>
                <p className="text-sm text-[#706663] px-4">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

