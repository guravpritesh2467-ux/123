import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES, PROFESSIONALS } from '../../data/mockData';
import { 
  Sparkles, 
  Clock, 
  Star, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  SlidersHorizontal, 
  Calendar, 
  UserCheck, 
  Filter 
} from 'lucide-react';

export const MakeupServicesPage: React.FC = () => {
  const { openBookingFlow, navigateTo } = useApp();

  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [priceSort, setPriceSort] = useState<'default' | 'low-high' | 'high-low'>('default');

  const makeupServices = SERVICES.filter((s) => s.category === 'makeup' || s.type === 'makeup');
  const makeupArtists = PROFESSIONALS.filter((p) => p.category === 'makeup' || p.serviceCategory === 'makeup' || p.category === 'both');

  const filteredServices = makeupServices
    .filter((s) => {
      if (selectedSubCategory === 'bridal' && !s.name.toLowerCase().includes('bridal')) return false;
      if (selectedSubCategory === 'party' && !s.name.toLowerCase().includes('party') && !s.name.toLowerCase().includes('glam')) return false;
      if (selectedSubCategory === 'hd' && !s.name.toLowerCase().includes('hd') && !s.name.toLowerCase().includes('editorial')) return false;
      return true;
    })
    .sort((a, b) => {
      if (priceSort === 'low-high') return a.startingPrice - b.startingPrice;
      if (priceSort === 'high-low') return b.startingPrice - a.startingPrice;
      return 0;
    });

  return (
    <div className="bg-[#FAF6F2] min-h-screen">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-b from-[#FFFDFB] to-[#FAF6F2] border-b border-[#F0DDD2] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE8EB] text-[#5C1D2E] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#B76E79]" />
              Verified Master Stylists & Artists
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#3E1120] mb-4">
              Professional Makeup Services
            </h1>
            <p className="text-xs sm:text-base text-[#66454E] leading-relaxed">
              From grand bridal transformations to red carpet party glam, book India’s finest verified makeup artists for at-home luxury service or atelier visits.
            </p>
          </div>

          {/* Value Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8">
            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#C59B27]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">100% Verified</span>
                <span className="text-[#7A5B64]">Strict background & hygiene audit</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <Sparkles className="w-5 h-5 text-[#B76E79]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">Luxury Vanity Kit</span>
                <span className="text-[#7A5B64]">Dior, Charlotte Tilbury, MAC</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <MapPin className="w-5 h-5 text-[#5C1D2E]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">At-Home Service</span>
                <span className="text-[#7A5B64]">Artist arrives at your venue</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <Clock className="w-5 h-5 text-[#C59B27]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">On-Time Guarantee</span>
                <span className="text-[#7A5B64]">Punctual & stress-free setup</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Pills & Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-[#EADBCE] shadow-xs">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Makeup Services' },
              { id: 'bridal', label: 'Bridal Transformations' },
              { id: 'party', label: 'Party & Cocktail Glam' },
              { id: 'hd', label: 'HD & Editorial' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedSubCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedSubCategory === tab.id
                    ? 'bg-[#5C1D2E] text-white shadow-sm'
                    : 'bg-[#FAF5F0] text-[#5C454D] hover:bg-[#F2E5DC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#7A5B64]">Sort:</span>
            <select
              value={priceSort}
              onChange={(e: any) => setPriceSort(e.target.value)}
              className="p-2 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] font-medium outline-none cursor-pointer"
            >
              <option value="default">Featured Artists</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl border border-[#EADBCE] overflow-hidden hover:border-[#C59B27] hover:shadow-xl hover:shadow-[#3E1120]/6 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-16/10 overflow-hidden bg-[#FAF4F0]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#5C1D2E]/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                  {service.duration}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#C59B27] text-xs font-extrabold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#C59B27]" />
                  {service.rating}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-base font-serif font-bold text-[#3E1120] mb-1.5">
                    {service.name}
                  </h3>
                  <p className="text-xs text-[#66454E] leading-relaxed line-clamp-2 mb-3">
                    {service.shortDescription}
                  </p>

                  {/* Highlights checklist */}
                  <div className="space-y-1.5 pt-2 border-t border-[#F5E6DD]">
                    {(service.highlights || service.inclusions || []).slice(0, 3).map((hl, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-[#4A2D34]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5C1D2E] shrink-0" />
                        <span className="truncate">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F5E6DD] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Starts From</span>
                    <span className="text-lg font-serif font-bold text-[#5C1D2E]">
                      ₹{service.startingPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={() => openBookingFlow(service)}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Book Service
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Artists Section */}
        <div className="bg-white rounded-3xl border border-[#EADBCE] p-8 sm:p-10 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#F4E6DE]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B76E79]">
                Verified Talent Pool
              </span>
              <h2 className="text-2xl font-serif font-bold text-[#3E1120]">
                Meet Our Top-Rated Makeup Artists
              </h2>
            </div>
            <p className="text-xs text-[#7A5B64] max-w-sm">
              Every artist brings their curated international vanity kit and undergoes extensive portfolio verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {makeupArtists.map((artist) => (
              <div
                key={artist.id}
                className="p-5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <img
                      src={artist.avatar}
                      alt={artist.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-[#C59B27]/50"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-[#3E1120]">{artist.name}</h4>
                        {(artist.isVerified || artist.verified) && (
                          <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
                        )}
                      </div>
                      <p className="text-xs text-[#7A5B64]">{artist.role}</p>
                      <div className="flex items-center gap-2 text-[11px] text-[#5C454D] mt-0.5">
                        <span className="flex items-center gap-0.5 text-[#C59B27] font-bold">
                          <Star className="w-3 h-3 fill-[#C59B27]" /> {artist.rating}
                        </span>
                        <span>•</span>
                        <span>{artist.experienceYears}+ Yrs Exp</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#66454E] line-clamp-2 mb-3">
                    {artist.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {artist.specialties.map((sp, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-white border border-[#ECD9CE] text-[10px] font-semibold text-[#5C1D2E]"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => openBookingFlow(undefined, artist)}
                  className="w-full py-2.5 rounded-xl bg-[#5C1D2E] hover:bg-[#4A1525] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Book with {artist.name.split(' ')[0]}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* How at-home service works */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] text-white">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E6C280] block mb-2">
              The Adornify Standard
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-3">
              How Our At-Home Makeup Service Works
            </h3>
            <p className="text-xs sm:text-sm text-[#FCE8EB] leading-relaxed mb-6">
              1. Choose your service package & preferred date.<br />
              2. Select a verified master artist or let us assign the top available match.<br />
              3. The artist arrives at your home/venue 15 minutes before the booking with sanitized luxury products.<br />
              4. Sit back, relax, and glow for your special occasion.
            </p>
            <button
              onClick={() => openBookingFlow()}
              className="px-6 py-3 rounded-xl bg-[#E6C280] hover:bg-[#D4AC60] text-[#3E1120] text-xs font-bold shadow-lg transition-transform hover:scale-[1.02] cursor-pointer"
            >
              Schedule Your Session Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
