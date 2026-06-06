import SectionTitle from '../components/SectionTitle';
import { faqs } from '../data/faqs';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import SEO from '../components/SEO';

const FAQ = () => {
  const [activeId, setActiveId] = useState<number | null>(faqs[0].id);

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO 
        title="সচরাচর জিজ্ঞাসা - Rupkotha Handmade Design" 
        description="অর্ডার দেওয়া, পেমেন্ট পদ্ধতি এবং ডেলিভারি সংক্রান্ত যাবতীয় প্রশ্নের উত্তর এখানে পাবেন।"
      />
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle
          title="সাধারণ জিজ্ঞাসা"
          subtitle="আপনার মনে থাকা সাধারণ কিছু প্রশ্নের উত্তর এখানে পাবেন"
        />

        <div className="space-y-6 mt-20">
          {faqs.map((faq, idx) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.8 }}
              className={`rounded-[4px] border transition-all duration-700 overflow-hidden ${
                activeId === faq.id 
                ? 'border-primary bg-[var(--color-surface)] shadow-2xl shadow-primary/[0.03]' 
                : 'border-[#F5E8E5] bg-white hover:border-primary/30'
              }`}
            >
              <button
                onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
                className="w-full px-10 py-8 flex items-center justify-between text-left group"
              >
                <span className={`text-xl transition-colors duration-500 font-serif font-bold leading-tight ${activeId === faq.id ? 'text-primary' : 'text-[#332D2B] group-hover:text-primary'}`}>
                  {faq.question}
                </span>
                <div className={`w-10 h-10 rounded-full transition-all duration-500 shrink-0 flex items-center justify-center ${activeId === faq.id ? 'bg-primary text-white rotate-180 shadow-lg shadow-primary/20' : 'bg-primary/5 text-primary group-hover:bg-primary/10'}`}>
                  {activeId === faq.id ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </div>
              </button>

              <AnimatePresence>
                {activeId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-10 pb-10 text-[#706663] text-lg leading-relaxed border-t border-primary/10 pt-10 font-light">
                      <p className="border-l-4 border-primary/20 pl-8 italic font-serif">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-12 md:p-16 bg-white rounded-[4px] border border-[#F5E8E5] text-center shadow-2xl shadow-primary/[0.02] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          
          <h3 className="text-2xl font-bold mb-6 font-serif text-[#332D2B]">আপনার প্রশ্ন কি এখানে নেই?</h3>
          <p className="text-[#706663] mb-12 text-base font-light">সরাসরি আমাদের সাথে কথা বলতে চাইলে কল করুন অথবা হোয়াটসঅ্যাপে একটি মেসেজ পাঠিয়ে দিন। আমরা দ্রুত উত্তর দেব।</p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-4">
             <a href="tel:+8801712456789" className="min-w-[200px] px-10 py-5 bg-[#332D2B] text-white rounded-[2px] font-bold uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-black transition-all">সরাসরি কল</a>
             <a href="https://wa.me/+8801712456789" className="min-w-[200px] px-10 py-5 bg-primary text-white rounded-[2px] font-bold uppercase text-[10px] tracking-[0.2em] shadow-2xl shadow-primary/20 hover:scale-105 transition-all">হোয়াটসঅ্যাপ</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
