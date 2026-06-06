import React from 'react';
import SectionTitle from '../components/SectionTitle';
import { motion } from 'motion/react';
import { Phone, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { BUSINESS_NAME, ADDRESS, PHONE_NUMBER, SOCIAL_LINKS } from '../constants';

const Contact = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <SEO 
        title={`যোগাযোগ করুন - ${BUSINESS_NAME}`} 
        description={`আমাদের সাথে যোগাযোগ করুন যেকোনো প্রশ্ন বা অর্ডারের জন্য। আমরা ${ADDRESS} থেকে আপনাদের সেবা দিয়ে যাচ্ছি।`}
      />
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <SectionTitle
          title="যোগাযোগ করুন"
          subtitle=""
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="bg-[#F8F5F3] p-12 rounded-[4px] border border-[#F5E8E5] shadow-sm">
              <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] block mb-4">Contact Information</span>
              <h3 className="text-4xl md:text-5xl font-bold text-[#332D2B] mb-8 font-serif leading-tight">
                
                <span className="text-primary italic">যোগাযোগ করুন</span>
              </h3>
              <p className="text-[#706663] text-lg leading-relaxed font-light">
                 আপনার প্রয়োজনীয় তথ্য জানতে বা অর্ডার নিশ্চিত করতে আমাদের সরাসরি কল অথবা হোয়াটসঅ্যাপে মেসেজ করুন।
              </p>
            </div>

            <div className="grid gap-6">
              <div className="p-8 rounded-[4px] bg-white border border-[#F5E8E5] shadow-sm">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#BCAAA4]">সরাসরি কল</p>
                    <p className="text-2xl font-bold text-[#332D2B] font-serif">{PHONE_NUMBER}</p>
                  </div>
                </div>
                <p className="text-sm text-[#706663] leading-relaxed">দ্রুত পদক্ষেপ নিতে আমাদের ফোন করুন, আপনার অর্ডার বা প্রশ্নের উত্তর অল্প সময়ে দেওয়া হবে।</p>
              </div>

              <div className="p-8 rounded-[4px] bg-white border border-[#F5E8E5] shadow-sm">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center text-[#25D366]">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#BCAAA4]">WhatsApp মেসেজ</p>
                    <p className="text-2xl font-bold text-[#332D2B] font-serif">{PHONE_NUMBER}</p>
                  </div>
                </div>
                <p className="text-sm text-[#706663] leading-relaxed">WhatsApp-এ সরাসরি ছবি, রঙ ও ডিজাইন শেয়ার করুন এবং দ্রুত উত্তর পান।</p>
              </div>

              <div className="p-8 rounded-[4px] bg-white border border-[#F5E8E5] shadow-sm">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#BCAAA4]">আমাদের ঠিকানা</p>
                    <p className="text-2xl font-bold text-[#332D2B] font-serif">{ADDRESS}</p>
                  </div>
                </div>
                <p className="text-sm text-[#706663] leading-relaxed">আপনি সরাসরি আমাদের শো-রুমে এসে দেখতে পারেন বা স্থানীয়ভাবে ডেলিভারি নিয়ে আলোচনা করতে পারেন।</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-12 md:p-16 rounded-[4px] shadow-2xl border border-[#F5E8E5]"
          >
            <h3 className="text-3xl font-bold text-[#332D2B] mb-6 font-serif">কিভাবে আমাদের সাথে যোগাযোগ করবেন</h3>
            <p className="text-[#706663] leading-relaxed text-lg mb-10">
               আপনার অর্ডার বা প্রশ্ন জানতে আমাদের নীচের মাধ্যমগুলোর মধ্যে যেকোনো একটি ব্যবহার করুন।
            </p>
            <div className="space-y-4">
              <div className="p-6 rounded-[4px] bg-[var(--color-surface)] border border-primary/10">
                <p className="text-sm text-[#706663]">আপনার রঙের সঙ্গে ম্যাচিং ডিজাইনের জন্য নাম, রঙ, এবং ছবি পাঠান।</p>
              </div>
              <div className="p-6 rounded-[4px] bg-[var(--color-surface)] border border-primary/10">
                <p className="text-sm text-[#706663]">ঈদ, বিয়ে, জন্মদিন বা পার্টির জন্য বিশেষ কাস্টম অর্ডার করতে দ্রুত যোগাযোগ করুন।</p>
              </div>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <a
                href={`https://wa.me/${PHONE_NUMBER.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-5 bg-[#25D366] text-white rounded-[4px] font-bold uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-[#25D366]/20 hover:bg-[#1ebe55] transition-all"
              >
                WhatsApp এ যোগাযোগ
              </a>
              <a
                href={`tel:${PHONE_NUMBER.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center justify-center px-8 py-5 border border-[#332D2B] text-[#332D2B] rounded-[4px] font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-[#332D2B] hover:text-white transition-all"
              >
                ফোন করুন
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-32">
          <SectionTitle 
            title="ম্যাপে আমাদের অবস্থান"
            subtitle="সরাসরি ভিজিট করতে পারেন আমাদের শো-রুমে"
          />
          <div className="w-full h-96 bg-[var(--color-surface)] rounded-xl border border-[#F5E8E5] shadow-inner relative overflow-hidden flex items-center justify-center group">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1600&auto=format&fit=crop&q=80"
              alt="Map Placeholder"
              className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-1000"
            />
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl mb-6 mx-auto animate-bounce">
                <MapPin className="text-primary w-8 h-8" />
              </div>
              <p className="text-lg font-bold text-[#4A4341] font-serif">{ADDRESS.split(',')[0]}</p>
              <p className="text-sm text-[#706663]">ম্যাপে বিস্তারিত দেখতে ক্লিক করুন</p>
              <a href="https://goo.gl/maps/placeholder" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block px-10 py-4 border-2 border-[#4A4341] text-[#4A4341] text-[10px] font-bold uppercase tracking-widest hover:bg-[#4A4341] hover:text-white transition-all">Google Maps-এ দেখুন</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

