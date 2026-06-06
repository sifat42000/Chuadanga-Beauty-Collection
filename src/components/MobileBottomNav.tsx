import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Images, ShoppingBag, Sparkles, MessageCircle, Info } from 'lucide-react';

const navItems = [
  { name: "হোম", path: "/", icon: Home },
  { name: "আমাদের সম্পর্কে", path: "/about", icon: Info },
  { name: "ডিজাইন", path: "/gallery", icon: Images },
  { name: "প্রোডাক্ট", path: "/products", icon: ShoppingBag },
  { name: "অর্ডার", path: "/custom-order", icon: Sparkles },
  { name: "যোগাযোগ", path: "/contact", icon: MessageCircle },
];

const MobileBottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#F5E8E5] px-2 md:hidden safe-area-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.03)] rounded-t-2xl">
      <div className="flex justify-around items-center h-[72px]">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `flex flex-col items-center justify-center flex-1 h-full space-y-1 transition-all duration-300 relative ${
                  isActive ? 'text-primary' : 'text-[#706663]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`p-2 rounded-xl transition-all duration-300 ${
                    isActive ? 'bg-primary/10 scale-110 shadow-sm' : 'bg-transparent'
                  }`}>
                    <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}`} />
                  </div>
                  <span className={`text-[10px] font-bold tracking-tight transition-all duration-300 ${
                    isActive ? 'opacity-100 scale-105 select-none' : 'opacity-70'
                  }`}>
                    {item.name}
                  </span>
                  {isActive && (
                    <div className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-[2px] bg-primary rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
      {/* Safe Area Handling for iPhone */}
      <div className="h-[env(safe-area-inset-bottom)] bg-transparent" />
    </nav>
  );
};

export default MobileBottomNav;
