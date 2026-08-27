import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin, 
  ShieldCheck, 
  Sparkles, 
  Award, 
  Clock, 
  Send,
  Check
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, openBookingFlow, showToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
      return;
    }
    setIsSubscribed(true);
    showToast('Subscribed!', 'Welcome to the Adornify Luxury Inner Circle.', 'success');
  };

  return (
    <footer className="bg-[#2D0C15] text-[#F9EBEF] border-t border-[#4A1525] pt-16 pb-12">
      {/* Trust Highlights Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#4A1525]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#3B111D]/60 border border-[#521827]">
            <div className="p-2.5 rounded-xl bg-[#5C1D2E] text-[#E6C280] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% BIS Hallmarked</h4>
              <p className="text-xs text-[#D8B4BE] mt-0.5 leading-relaxed">
                Govt. certified gold purity and IGI/GIA certified diamonds.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#3B111D]/60 border border-[#521827]">
            <div className="p-2.5 rounded-xl bg-[#5C1D2E] text-[#E6C280] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Vetted Master Artists</h4>
              <p className="text-xs text-[#D8B4BE] mt-0.5 leading-relaxed">
                Hospital-grade sanitized kits & verified portfolio trials.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#3B111D]/60 border border-[#521827]">
            <div className="p-2.5 rounded-xl bg-[#5C1D2E] text-[#E6C280] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Bespoke 3D CAD Design</h4>
              <p className="text-xs text-[#D8B4BE] mt-0.5 leading-relaxed">
                Photorealistic 3D render preview in 48 hours for custom pieces.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#3B111D]/60 border border-[#521827]">
            <div className="p-2.5 rounded-xl bg-[#5C1D2E] text-[#E6C280] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Doorstep Convenience</h4>
              <p className="text-xs text-[#D8B4BE] mt-0.5 leading-relaxed">
                On-time verified professionals at your home or wedding suite.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" size="lg" />
            <p className="text-xs text-[#D8B4BE] leading-relaxed max-w-sm">
              Adornify is India's premier luxury beauty and bespoke jewellery ecosystem. 
              Connecting discerning brides and connoisseurs with verified celebrity artists and master jewellers.
            </p>
            <div className="text-xs text-[#E6C280] italic font-serif">
              “Your beauty and jewellery, beautifully taken care of.”
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F0D0D7] block mb-2">
                Join The Adornify Vault
              </span>
              {isSubscribed ? (
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#4A1525] border border-[#6B2035] text-xs text-[#E6C280]">
                  <Check className="w-4 h-4 text-[#8FD19E]" />
                  <span>Thank you for subscribing! Check your inbox soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 bg-[#3B111D] border border-[#5E1E2F] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#B07B88] focus:outline-none focus:border-[#E6C280]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="px-4 py-2.5 bg-[#E6C280] hover:bg-[#D4AF37] text-[#2D0C15] rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E6C280] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D8B4BE]">
              <li>
                <button
                  onClick={() => navigateTo('makeup')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Makeup Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('jewellery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Jewellery Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('jewellery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Custom Design
                </button>
              </li>
              <li>
                <button
                  onClick={() => openBookingFlow()}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Consultations
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('makeup')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Bridal Troussaeu Prep
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E6C280] mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D8B4BE]">
              <li>
                <button
                  onClick={() => navigateTo('shop')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Best Sellers
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Diamond Jewellery
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('designs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Design Showcase
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Heritage Polki
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E6C280] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D8B4BE]">
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('partner')}
                  className="hover:text-white transition-colors cursor-pointer text-[#E6C280] font-semibold"
                >
                  Become a Partner
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Concierge
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Hallmarking & Ethics
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Careers
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E6C280] mb-4">
              Support
            </h4>
            <ul className="space-y-2.5 text-xs text-[#D8B4BE]">
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('account')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Booking Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Shipping & Insured Transit
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  15-Day Returns & Buyback
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy & Terms
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Socials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#4A1525] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B07B88]">
        <div>
          © 2026 Adornify Luxury Technologies Pvt. Ltd. All rights reserved.
        </div>

        {/* Socials */}
        <div className="flex items-center gap-4 text-[#D8B4BE]">
          <a href="#instagram" className="p-2 rounded-full bg-[#3B111D] hover:text-[#E6C280] transition-colors" aria-label="Instagram">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="#facebook" className="p-2 rounded-full bg-[#3B111D] hover:text-[#E6C280] transition-colors" aria-label="Facebook">
            <Facebook className="w-4 h-4" />
          </a>
          <a href="#twitter" className="p-2 rounded-full bg-[#3B111D] hover:text-[#E6C280] transition-colors" aria-label="Twitter">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="#linkedin" className="p-2 rounded-full bg-[#3B111D] hover:text-[#E6C280] transition-colors" aria-label="LinkedIn">
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
