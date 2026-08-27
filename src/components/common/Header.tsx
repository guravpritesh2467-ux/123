import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import { CITIES } from '../../data/mockData';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Menu, 
  X, 
  User, 
  Sparkles, 
  CalendarCheck, 
  ChevronDown,
  ShieldCheck,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const { 
    currentPage, 
    navigateTo, 
    selectedCity, 
    setSelectedCity,
    cartTotalCount, 
    setIsCartOpen,
    wishlist, 
    openBookingFlow,
    setIsSearchOpen,
    currentRole,
    setCurrentRole,
    user
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'makeup', label: 'Makeup' },
    { id: 'jewellery', label: 'Jewellery' },
    { id: 'shop', label: 'Shop' },
    { id: 'designs', label: 'Designs' },
    { id: 'about', label: 'About' },
    { id: 'partner', label: 'Become a Partner' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDFB]/95 backdrop-blur-md border-b border-[#F2E5DC] transition-all duration-300">
      {/* Top Banner: Trust bar & Role Switcher Demo Bar */}
      <div className="bg-[#421422] text-[#F9EBEF] text-[11px] font-medium tracking-wide py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E6C280] animate-pulse"></span>
            <span className="hidden sm:inline">Certified BIS Hallmarked Jewellery • 100% Verified Beauty Directors</span>
            <span className="sm:hidden">100% Certified Luxury Beauty & Jewellery</span>
          </div>

          {/* Quick Portal Switcher (Customer / Partner / Admin) */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[#E0A96D] hidden md:inline text-[11px]">Demo Mode:</span>
            <div className="flex items-center bg-[#2F0C17] rounded-full p-0.5 border border-[#6B2438]">
              <button
                onClick={() => {
                  setCurrentRole('customer');
                  navigateTo('home');
                }}
                className={`px-2 py-0.5 text-[10px] font-medium rounded-full transition-all cursor-pointer ${
                  currentRole === 'customer'
                    ? 'bg-[#E6C280] text-[#3A101D] font-bold shadow-xs'
                    : 'text-[#E0CFD5] hover:text-white'
                }`}
              >
                Customer
              </button>
              <button
                onClick={() => {
                  setCurrentRole('partner');
                  navigateTo('partner-dashboard');
                }}
                className={`px-2 py-0.5 text-[10px] font-medium rounded-full transition-all cursor-pointer ${
                  currentRole === 'partner'
                    ? 'bg-[#E6C280] text-[#3A101D] font-bold shadow-xs'
                    : 'text-[#E0CFD5] hover:text-white'
                }`}
              >
                Partner Hub
              </button>
              <button
                onClick={() => {
                  setCurrentRole('admin');
                  navigateTo('admin-dashboard');
                }}
                className={`px-2 py-0.5 text-[10px] font-medium rounded-full transition-all cursor-pointer ${
                  currentRole === 'admin'
                    ? 'bg-[#E6C280] text-[#3A101D] font-bold shadow-xs'
                    : 'text-[#E0CFD5] hover:text-white'
                }`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <div className="shrink-0">
            <Logo
              size="md"
              onClick={() => navigateTo('home')}
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => navigateTo(link.id as any)}
                  className={`text-[13.5px] font-medium tracking-wide transition-all relative py-1 cursor-pointer ${
                    isActive
                      ? 'text-[#5C1D2E] font-semibold'
                      : 'text-[#5C454D] hover:text-[#5C1D2E]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C59B27] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* City Selector */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#4A1525] bg-[#F7EFE9] border border-[#ECD9CE] hover:border-[#C59B27] transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#B76E79]" />
                <span>{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-[#7B5B64]" />
              </button>

              <AnimatePresence>
                {isCityDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white border border-[#F0DDD2] rounded-xl shadow-xl p-2 z-50"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9E6B77] px-2.5 py-1">
                      Select Location
                    </div>
                    {CITIES.map((city) => (
                      <button
                        key={city}
                        onClick={() => {
                          setSelectedCity(city);
                          setIsCityDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                          selectedCity === city
                            ? 'bg-[#FBECEF] text-[#5C1D2E] font-semibold'
                            : 'text-[#4A3238] hover:bg-[#FAF3EF]'
                        }`}
                      >
                        {city}
                        {selectedCity === city && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79]"></span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Global Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search makeup, jewellery, and services"
              className="p-2.5 text-[#4A1525] hover:text-[#7A1E34] hover:bg-[#F7EFE9] rounded-full transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => navigateTo('account')}
              aria-label="Wishlist"
              className="relative p-2.5 text-[#4A1525] hover:text-[#7A1E34] hover:bg-[#F7EFE9] rounded-full transition-colors hidden sm:block cursor-pointer"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#5C1D2E] text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative p-2.5 text-[#4A1525] hover:text-[#7A1E34] hover:bg-[#F7EFE9] rounded-full transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartTotalCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#C59B27] text-[#2D0C15] text-[9px] font-extrabold flex items-center justify-center shadow-xs">
                  {cartTotalCount}
                </span>
              )}
            </button>

            {/* User Account / Profile Menu */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                className="flex items-center gap-2 p-1.5 pr-2.5 rounded-full border border-[#EADBCE] bg-[#FAF5F0] hover:border-[#C59B27] transition-colors cursor-pointer"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover border border-[#C59B27]/40"
                />
                <span className="text-xs font-semibold text-[#4A1525] max-w-[80px] truncate">
                  {user.name.split(' ')[0]}
                </span>
              </button>

              <AnimatePresence>
                {isAccountMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-56 bg-white border border-[#F0DDD2] rounded-2xl shadow-xl p-2 z-50"
                  >
                    <div className="p-3 border-b border-[#F5E8E0] mb-1">
                      <p className="text-xs font-bold text-[#3E1120]">{user.name}</p>
                      <p className="text-[11px] text-[#8C626E]">{user.email}</p>
                      <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FCE8EB] text-[#7A1E34] text-[10px] font-semibold">
                        <Sparkles className="w-3 h-3 text-[#C59B27]" />
                        {user.membershipTier}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        navigateTo('account');
                        setIsAccountMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#4A2D34] hover:bg-[#FAF3EF] flex items-center gap-2 cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-[#B76E79]" />
                      My Profile & Bookings
                    </button>

                    <button
                      onClick={() => {
                        navigateTo('partner-dashboard');
                        setIsAccountMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#4A2D34] hover:bg-[#FAF3EF] flex items-center gap-2 cursor-pointer"
                    >
                      <Briefcase className="w-3.5 h-3.5 text-[#B76E79]" />
                      Partner Portal
                    </button>

                    <button
                      onClick={() => {
                        navigateTo('admin-dashboard');
                        setIsAccountMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#4A2D34] hover:bg-[#FAF3EF] flex items-center gap-2 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#B76E79]" />
                      Admin Control Center
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Prominent "Book Now" CTA Button */}
            <button
              onClick={() => openBookingFlow()}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] shadow-sm shadow-[#5C1D2E]/25 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-[#E6C280]" />
              <span>Book Now</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#4A1525] hover:bg-[#F7EFE9] rounded-xl cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FFFDFB] border-b border-[#F0DDD2] px-6 py-5 shadow-2xl overflow-hidden"
          >
            {/* City Selector on mobile */}
            <div className="flex items-center justify-between pb-4 border-b border-[#F4E6DE] mb-4">
              <span className="text-xs font-semibold text-[#663A46] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B76E79]" />
                Location:
              </span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="text-xs font-semibold text-[#4A1525] bg-[#F7EFE9] border border-[#E6D0C5] rounded-lg px-2.5 py-1 outline-none"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    navigateTo(link.id as any);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === link.id
                      ? 'bg-[#FCE8EB] text-[#5C1D2E] font-semibold'
                      : 'text-[#4A2D34] hover:bg-[#FAF3EF]'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              <div className="pt-3 border-t border-[#F4E6DE] mt-2 flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    openBookingFlow();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 rounded-xl text-center text-xs font-bold text-white bg-[#5C1D2E] shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#E6C280]" />
                  Book a Service
                </button>

                <button
                  onClick={() => {
                    navigateTo('shop');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-3 rounded-xl text-center text-xs font-bold text-[#4A1525] bg-[#F5E6DD] hover:bg-[#EED8CC] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#B76E79]" />
                  Shop Ready-Made Jewellery
                </button>

                <button
                  onClick={() => {
                    navigateTo('account');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl text-center text-xs font-semibold text-[#5C1D2E] border border-[#E6D0C5] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  My Account & Orders
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
