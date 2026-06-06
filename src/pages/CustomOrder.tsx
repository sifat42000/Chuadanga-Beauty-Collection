import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { motion } from 'motion/react';
import { MessageCircle, Phone, MapPin, FileText, Palette } from 'lucide-react';
import OptimizedImage from '../components/OptimizedImage';
import SEO from '../components/SEO';
import { customOrderImage } from '../data/sectionImages';
import { BUSINESS_NAME, PHONE_NUMBER, WHATSAPP_LINKS } from '../constants';

const CustomOrder = () => {
  return (
    <div className="pt-32 pb-24 bg-[var(--color-surface)]">
      <SEO 
        title={`কাস্টম অর্ডার - ${BUSINESS_NAME}`} 
        description="আপনার ভাবনার ডিজাইনকে আমরা দেবো বাস্তবে পূর্ণতা। ড্রেস ম্যাচিং হেয়ার ব্যান্ড বা ক্লিপ কাস্টম অর্ডার করুন।"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <SectionTitle
          title="কাস্টম অর্ডার সার্ভিস"
          subtitle="আপনার ভাবনার ডিজাইনকে আমরা দেবো বাস্তবে পূর্ণতা। আপনার পছন্দ মতোই তৈরি হবে প্রতিটি পণ্য।"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-12 md:p-16 rounded-[4px] shadow-2xl border border-[#F5E8E5]"
          >
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-[#332D2B] mb-6 font-serif">কাস্টম অর্ডার করুন</h3>
              <p className="text-[#706663] text-lg leading-relaxed">
                 আপনার ডিজাইন, রঙ ও রেফারেন্স ছবি সরাসরি WhatsApp বা ফোনে পাঠান, আমরা আপনার সাথে দ্রুত যোগাযোগ করবো।
              </p>
            </div>

            <div className="grid gap-6">
              <div className="p-8 rounded-[4px] bg-[var(--color-surface)] border border-primary/10">
                <h4 className="text-xl font-semibold text-[#332D2B] mb-3">কি জানাতে হবে?</h4>
                <p className="text-sm text-[#706663] leading-relaxed">আপনার রঙ, কাপড়, ডিজাইন স্টাইল এবং প্রয়োজনীয় occasions সংক্রান্ত তথ্য পাঠান।</p>
              </div>
              <div className="p-8 rounded-[4px] bg-[var(--color-surface)] border border-primary/10">
                <h4 className="text-xl font-semibold text-[#332D2B] mb-3">কিভাবে শুরু করবেন?</h4>
                <p className="text-sm text-[#706663] leading-relaxed">আমাদেরকে ছবি, রঙ এবং ডিজাইনের অনুপ্রেরণা পাঠান, আমরা পরবর্তী ধাপে আপনার জন্য সেরা অপশন সাজিয়ে দেব।</p>
              </div>
              <div className="p-8 rounded-[4px] bg-[var(--color-surface)] border border-primary/10">
                <h4 className="text-xl font-semibold text-[#332D2B] mb-3">সহজ যোগাযোগ</h4>
                <p className="text-sm text-[#706663] leading-relaxed">WhatsApp বা ফোনে দ্রুত সরাসরি যোগাযোগ করুন। এতে আপনার অর্ডার প্রসেস দ্রুত হবে।</p>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <a
                href={WHATSAPP_LINKS.GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-5 bg-[#25D366] text-white rounded-[4px] font-bold uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-[#25D366]/20 hover:bg-[#1ebe55] transition-all"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp এ যোগাযোগ
              </a>
              <a
                href={`tel:${PHONE_NUMBER.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center justify-center px-8 py-5 border border-[#332D2B] text-[#332D2B] rounded-[4px] font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#332D2B] hover:text-white transition-all"
              >
                <Phone className="w-4 h-4 mr-2" />
                ফোন করুন
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12 lg:sticky lg:top-32"
          >
            <div className="p-12 md:p-16 rounded-[4px] bg-white shadow-2xl border border-[#F5E8E5] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
              <h3 className="text-3xl font-bold text-[#332D2B] mb-12 font-serif leading-tight">কেন আমাদের কাস্টম ডিজাইন বেছে নেবেন?</h3>
              <div className="space-y-12">
                {[
                  { title: 'সম্পূর্ণ ইউনিক কাজ', desc: 'আপনার দেয়া আইডিয়া বা ছবি অনুযায়ী একদম ইউনিক ডিজাইন আমরা তৈরি করি যা অন্য কোথাও পাওয়া যাবে না।' },
                  { title: 'ম্যাচিং ড্রেস সার্ভিস', desc: 'আপনার শাড়ি, সালোয়ার কামিজ বা লেহেঙ্গার কাপড়ের সাথে মিলিয়ে নিখুঁত এক্সেসরিজ আমরা তৈরি করতে পারি।' },
                  { title: 'প্রিমিয়াম ফিনিশিং', desc: 'হাতে তৈরি প্রতিটি পণ্যে আমরা সময় নিয়ে নিখুঁত কারুকাজ নিশ্চিত করি যা আপনাকে দিবে আভিজাত্যের ছোঁয়া।' }
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start group">
                    <div className="w-12 h-12 bg-primary/5 rounded-[4px] flex items-center justify-center text-primary font-bold text-xs mr-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0 border border-primary/10">
                      ০{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[#332D2B] mb-3 font-serif">{benefit.title}</h4>
                      <p className="text-[#706663] text-sm leading-relaxed font-light">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-20 pt-12 border-t border-[#F5E8E5]">
                <p className="text-[#BCAAA4] text-[9px] font-bold uppercase tracking-[0.2em] mb-8">সরাসরি কথা বলতে চান?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a href={WHATSAPP_LINKS.GENERAL} className="px-8 py-5 bg-[#25D366] text-white rounded-[2px] font-bold text-[10px] uppercase tracking-widest flex items-center justify-center group">
                    <MessageCircle className="w-4 h-4 mr-3 group-hover:rotate-12 transition-transform" />
                    <span>WhatsApp</span>
                  </a>
                  <a href={`tel:${PHONE_NUMBER.replace(/[^0-9]/g, '')}`} className="px-8 py-5 bg-[#332D2B] text-white rounded-[2px] font-bold text-[10px] uppercase tracking-widest flex items-center justify-center group">
                    <Phone className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-[4px] overflow-hidden shadow-2xl relative group h-96">
              <OptimizedImage 
                src={customOrderImage}
                alt="Process" 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                width={800}
                height={800}
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
              <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-3xl font-bold font-serif italic mb-2 tracking-tight">"আপনার আইডিয়া, আমাদের সৃজনশীলতা"</p>
                <p className="text-white/60 text-xs uppercase tracking-widest">Proudly Handcrafted in {BUSINESS_NAME}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CustomOrder;
