import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Home, 
  Sparkles, 
  ShoppingBag, 
  CalendarCheck, 
  User 
} from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { currentPage, navigateTo, openBookingFlow, cartTotalCount } = useApp();

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'makeup', label: 'Services', icon: Sparkles },
    { id: 'shop', label: 'Shop', icon: ShoppingBag, badge: cartTotalCount > 0 ? cartTotalCount : undefined },
    { id: 'account', label: 'Bookings', icon: CalendarCheck },
    { id: 'account', label: 'Profile', icon: User }
  ];

  return (
    <>
      {/* Sticky Action Bar on Mobile for Instant Booking / Shopping */}
      <div className="md:hidden fixed bottom-16 left-0 right-0 z-30 px-4 py-2 bg-gradient-to-t from-[#FFFDFB] via-[#FFFDFB]/95 to-transparent pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto flex items-center gap-2">
          {currentPage === 'shop' || currentPage === 'product-detail' ? (
            <button
              onClick={() => openBookingFlow()}
              className="flex-1 py-3 px-4 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#5C1D2E]/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#E6C280]" />
              Book Makeup Artist
            </button>
          ) : (
            <button
              onClick={() => openBookingFlow()}
              className="flex-1 py-3 px-4 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#5C1D2E]/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#E6C280]" />
              Book a Service
            </button>
          )}

          <button
            onClick={() => navigateTo(currentPage === 'shop' ? 'designs' : 'shop')}
            className="py-3 px-4 bg-[#F2E5DC] text-[#4A1525] text-xs font-bold rounded-xl border border-[#E2D2C6] shadow-sm flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#B76E79]" />
            <span>{currentPage === 'shop' ? 'Designs' : 'Shop'}</span>
          </button>
        </div>
      </div>

      {/* Main Sticky Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDFB] border-t border-[#F0DDD2] py-2 px-3 shadow-[0_-4px_20px_rgba(45,12,21,0.06)]">
        <div className="flex items-center justify-around">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            // Match active states
            const isActive = 
              (item.id === 'home' && currentPage === 'home') ||
              (item.label === 'Services' && (currentPage === 'makeup' || currentPage === 'jewellery')) ||
              (item.id === 'shop' && (currentPage === 'shop' || currentPage === 'designs')) ||
              (item.label === 'Bookings' && currentPage === 'account') ||
              (item.label === 'Profile' && currentPage === 'account' && index === 4);

            return (
              <button
                key={`${item.label}-${index}`}
                onClick={() => navigateTo(item.id as any)}
                className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl relative transition-all min-w-[56px] min-h-[44px] cursor-pointer ${
                  isActive ? 'text-[#5C1D2E]' : 'text-[#8C6B75] hover:text-[#5C1D2E]'
                }`}
              >
                <div className="relative">
                  <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                  {item.badge && (
                    <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-[#C59B27] text-[#2D0C15] text-[9px] font-black flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] mt-1 ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 w-4 h-0.5 bg-[#C59B27] rounded-full"></span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
