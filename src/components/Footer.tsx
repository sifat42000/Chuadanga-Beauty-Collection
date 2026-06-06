import { NavLink } from 'react-router-dom';
import { Facebook, Phone, MapPin } from 'lucide-react';
import { BUSINESS_NAME, TAGLINE, ADDRESS, PHONE_NUMBER, COPYRIGHT_YEAR, SOCIAL_LINKS } from '../constants';

const Footer = () => {
  const footerLinks = {
    quick: [
      { name: 'হোম', path: '/' },
      { name: 'আমাদের সম্পর্কে', path: '/about' },
      { name: 'গ্যালারি', path: '/gallery' },
      { name: 'কালেকশন', path: '/products' },
      { name: 'অর্ডার নিয়ম', path: '/how-to-order' },
    ],
    support: [
      { name: 'সচরাচর জিজ্ঞাসা (FAQ)', path: '/faq' },
      { name: 'কন্টাক্ট', path: '/contact' },
      { name: 'কাস্টম অর্ডার', path: '/custom-order' },
    ],
  };

  return (
    <footer className="bg-[#332D2B] text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-15 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <NavLink to="/" className="flex flex-col group">
              <span className="text-2xl font-bold font-serif italic text-primary tracking-tighter group-hover:scale-105 transition-transform origin-left duration-500">
                {BUSINESS_NAME}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] mt-2 text-white/40">
                {TAGLINE}
              </span>
            </NavLink>
            <p className="mt-8 text-sm text-white/60 leading-relaxed font-light">
              আমরা চুয়াডাঙ্গা ভিত্তিক একটি হ্যান্ডমেড প্রতিষ্ঠান। যত্ন, রুচি ও ভালোবাসার সমন্বয়ে আমাদের হাতে তৈরি প্রতিটি পণ্যে থাকে আভিজাত্যের ছোঁয়া।
            </p>
            <div className="mt-10 flex space-x-5">
              <a href={SOCIAL_LINKS.FACEBOOK} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-500 group">
                <Facebook className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-10">Useful Links</h3>
            <ul className="space-y-4">
              {footerLinks.quick.map((link, idx) => (
                <li key={idx}>
                  <NavLink to={link.path} className="text-sm text-white/60 hover:text-primary transition-all duration-300 flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-primary transition-all duration-300" />
                    <span className="group-hover:ml-3">{link.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-10">Help & Support</h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link, idx) => (
                <li key={idx}>
                  <NavLink to={link.path} className="text-sm text-white/60 hover:text-primary transition-all duration-300 flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-primary transition-all duration-300" />
                    <span className="group-hover:ml-3">{link.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary mb-10">Contact Us</h3>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">সরাসরি কল</p>
                  <p className="text-sm font-bold">{PHONE_NUMBER}</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">আমাদের ঠিকানা</p>
                  <p className="text-sm font-bold">{ADDRESS}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/30 text-center md:text-left space-y-6 md:space-y-0">
          <p>© {COPYRIGHT_YEAR} {BUSINESS_NAME}</p>
          <div className="flex items-center space-x-8">
             <NavLink to="/faq" className="hover:text-white transition-colors">Privacy Policy</NavLink>
             <NavLink to="/faq" className="hover:text-white transition-colors">Terms of Service</NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

