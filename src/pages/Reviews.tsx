import SectionTitle from '../components/SectionTitle';
import { reviews } from '../data/reviews';
import { motion } from 'motion/react';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Reviews = () => {
  return (
    <div className="pt-32 pb-24 bg-[var(--color-surface)] min-h-screen">
      <SEO 
        title="গ্রাহকদের মতামত - Rupkotha Handmade Design" 
        description="আমাদের কাজে সন্তুষ্ট গ্রাহকদের রিভিউ এবং অভিজ্ঞতাগুলো এখানে পড়ুন।"
      />
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <SectionTitle
          title="গ্রাহকদের মূল্যবান মতামত"
          subtitle="আমাদের সেবার মান এবং পণ্যের গুণগত মান সম্পর্কে আমাদের প্রিয় গ্রাহকদের কিছু অভিজ্ঞতা"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="bg-white p-10 rounded-[4px] shadow-sm border border-[#F5E8E5] relative group hover:shadow-2xl transition-all duration-700 overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/[0.03] rounded-full group-hover:scale-150 transition-transform duration-1000" />
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/[0.07] group-hover:text-primary/10 transition-colors duration-700" />
              
              <div className="flex space-x-1 mb-8 relative">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${i < review.rating ? 'text-primary fill-current' : 'text-gray-200'}`} 
                  />
                ))}
              </div>

              <p className="text-lg text-[#332D2B] mb-12 leading-relaxed font-serif relative italic font-light">
                "{review.comment}"
              </p>

              <div className="flex items-center space-x-5 border-t border-[#F5E8E5] pt-10 relative">
                <div className="w-14 h-14 bg-primary/5 rounded-[4px] overflow-hidden flex items-center justify-center font-bold text-primary text-2xl border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  {review.user[0]}
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#332D2B] font-serif leading-none mb-2">{review.user}</h4>
                  <p className="text-[9px] text-[#BCAAA4] font-bold uppercase tracking-[0.2em]">Verified Purchase: {review.productName}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center bg-white p-16 md:p-28 rounded-[4px] border border-[#F5E8E5] shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/[0.02] rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          
          <div className="relative z-10">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-6 block">Ready to order?</span>
            <h2 className="text-4xl md:text-6xl font-bold text-[#332D2B] mb-10 font-serif leading-tight">
              আপনিও আপনার পছন্দের <br />
              <span className="text-primary italic">ডিজাইনটি অর্ডার করুন</span>
            </h2>
            <p className="text-[#706663] text-lg mb-14 max-w-2xl mx-auto leading-relaxed font-light">
              আমরা আপনার প্রতিটি শখের জিনিস অত্যন্ত যত্নের সাথে তৈরি করি। আপনার প্রয়োজনীয় তথ্য দিয়ে আজই একটি কাস্টম রিকুয়েস্ট পাঠিয়ে দিন।
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8">
              <Link 
                to="/products"
                className="min-w-[220px] px-10 py-6 bg-primary text-white rounded-[2px] font-bold uppercase text-[10px] tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-105 transition-all duration-500 flex items-center justify-center group"
              >
                পণ্য দেখুন
                <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/custom-order"
                className="min-w-[220px] px-10 py-6 border border-[#332D2B] text-[#332D2B] rounded-[2px] font-bold uppercase text-[10px] tracking-[0.2em] hover:bg-[#332D2B] hover:text-white transition-all duration-500"
              >
                কাস্টম অর্ডার করুন
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Reviews;

