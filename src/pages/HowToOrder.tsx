import SectionTitle from '../components/SectionTitle';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const HowToOrder = () => {
  const steps = [
    {
      id: '০১',
      title: 'ডিজাইন পছন্দ করুন',
      text: 'আমাদের শপ বা গ্যালারি থেকে আপনার পছন্দের ইউনিক ডিজাইনটি খুঁজে নিন।'
    },
    {
      id: '০২',
      title: 'কালার ও কাস্টমাইজেশন',
      text: 'আপনার পছন্দের কালার, সাইজ বা কোনো স্পেশাল মডিফিকেশন থাকলে আমাদের জানান।'
    },
    {
      id: '০৩',
      title: 'অর্ডার কনফার্ম করুন',
      text: 'Messenger বা WhatsApp-এ আমাদের সাথে কথা বলে আপনার অর্ডারটি কনফার্ম করুন।'
    },
    {
      id: '০৪',
      title: 'পেমেন্ট সম্পন্ন করুন',
      text: 'নির্ভরযোগ্য পেমেন্ট গেটওয়ে বা ক্যাশ অন ডেলিভারি (যেখানে প্রযোজ্য) এর মাধ্যমে পেমেন্ট নিশ্চিত করুন।'
    },
    {
      id: '০৫',
      title: 'ডেলিভারি বুঝে নিন',
      text: 'আমরা আপনার ডিজাইনটি তৈরি করে নির্দিষ্ট সময়ের মধ্যে আপনার ঠিকানায় পৌঁছে দেবো।'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-white overflow-hidden">
      <SEO 
        title="অর্ডারের নিয়মাবলী - Rupkotha Handmade Design" 
        description="কিভাবে রূপকথা হ্যান্ডমেড শপ থেকে অর্ডার করবেন তার সহজ ধাপগুলো জেনে নিন।"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <SectionTitle
          title="অর্ডার করার পদ্ধতি"
          subtitle="আমাদের ওয়েবসাইট থেকে আপনার পছন্দের পণ্যটি ৫টি সহজ ধাপে অর্ডার করতে পারবেন।"
        />

        <div className="relative mt-24">
          {/* Timeline Line */}
          <div className="absolute left-[31px] md:left-1/2 top-0 bottom-0 w-[1px] bg-[#F5E8E5] -translate-x-1/2 hidden md:block" />

          <div className="space-y-16 md:space-y-32">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className="w-full md:w-1/2 flex justify-center px-6 md:px-20">
                  <div className={`w-full p-10 md:p-14 rounded-[4px] bg-white border border-[#F5E8E5] relative ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-left group hover:border-primary/40 transition-all duration-700 shadow-xl shadow-primary/[0.02]`}>
                    <div className={`absolute top-0 ${idx % 2 === 0 ? 'md:right-10 md:translate-x-0 -translate-x-1/2 left-1/2' : 'md:left-10 md:translate-x-0 -translate-x-1/2 left-1/2'} -translate-y-1/2 text-7xl font-serif font-bold text-primary/[0.07] group-hover:text-primary/10 transition-all duration-700 pointer-events-none`}>
                      {step.id}
                    </div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-4 block">Step {step.id}</span>
                    <h3 className="text-2xl font-bold text-[#332D2B] mb-6 font-serif leading-tight">{step.title}</h3>
                    <p className="text-[#706663] text-base leading-relaxed font-light">{step.text}</p>
                  </div>
                </div>

                {/* Dot */}
                <div className="w-16 h-16 rounded-full bg-white border border-primary/10 flex items-center justify-center z-10 my-10 md:my-0 shadow-2xl shrink-0 group hover:scale-110 transition-transform duration-500">
                  <div className="w-3 h-3 bg-primary rounded-full group-hover:scale-150 transition-transform duration-500" />
                </div>

                {/* Spacer for other side */}
                <div className="w-full md:w-1/2 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-40 p-12 md:p-24 bg-[#332D2B] rounded-[4px] text-center text-white relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10 space-y-10">
            <h2 className="text-3xl font-bold font-serif italic">একটি বিশেষ দ্রষ্টব্য</h2>
            <p className="text-xl text-primary leading-relaxed max-w-3xl mx-auto font-light font-serif">
              “কাস্টম অর্ডারের ক্ষেত্রে সময় ও দাম ডিজাইনের জটিলতা ও উপাদানের উপর নির্ভর করে। আমরা প্রতিটি কারুকার্য নিখুঁত করতে প্রয়োজনীয় সময় নিয়ে কাজ করি।”
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8 pt-6">
              <a href="https://wa.me/+8801712456789" className="min-w-[250px] px-10 py-6 bg-primary text-white rounded-[2px] font-bold uppercase text-[10px] tracking-[0.2em] hover:scale-105 shadow-2xl shadow-primary/30 transition-all duration-500">হোয়াটসঅ্যাপ মেসেজ</a>
              <Link to="/contact" className="min-w-[250px] px-10 py-6 border border-white/20 text-white rounded-[2px] font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-white hover:text-[#332D2B] transition-all duration-500">যোগাযোগ করুন</Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HowToOrder;
