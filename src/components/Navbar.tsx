import { NavLink, Link } from 'react-router-dom';
import { Facebook } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BUSINESS_NAME, TAGLINE, SOCIAL_LINKS } from '../constants';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'হোম', path: '/' },
    { title: 'আমাদের সম্পর্কে', path: '/about' },
    { title: 'ডিজাইন গ্যালারি', path: '/gallery' },
    { title: 'প্রোডাক্ট', path: '/products' },
    { title: 'কাস্টম অর্ডার', path: '/custom-order' },
    { title: 'অর্ডার নিয়ম', path: '/how-to-order' },
    { title: 'যোগাযোগ', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[60] transition-all duration-500 ${
        scrolled 
        ? 'bg-white/90 backdrop-blur-lg border-b border-[#F5E8E5] py-4' 
        : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        <div className="flex justify-between items-center">
          <Link 
            to="/" 
            className="flex items-center gap-3 group"
          >
            <img
              src="/image/logo/logo.png"
              alt="Chuadanga Beauty Collection logo"
              className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-full"
            />
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold font-serif italic text-primary tracking-tighter leading-none group-hover:scale-105 transition-transform origin-left duration-500">
                {BUSINESS_NAME.split(' ').slice(0, 2).join(' ')} <span className="text-[#332D2B]">{BUSINESS_NAME.split(' ').slice(2).join(' ')}</span>
              </span>
              <span className="text-[10px] md:text-xs text-[#BCAAA4] font-bold mt-1 opacity-80">
                {TAGLINE}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-500 hover:text-primary relative group ${
                    isActive ? 'text-primary' : 'text-[#332D2B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.title}
                    <span className={`absolute -bottom-1 left-0 w-full h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ${isActive ? 'scale-x-100' : ''}`} />
                  </>
                )}
              </NavLink>
            ))}
            
            <div className="flex items-center pl-6 border-l border-[#F5E8E5] space-x-4">
              <a href={SOCIAL_LINKS.FACEBOOK} target="_blank" rel="noopener noreferrer" className="text-[#332D2B] hover:text-[#1877F2] transition-all duration-500 hover:scale-110"><Facebook className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Mobile Menu Button - Removed since we use MobileBottomNav */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

