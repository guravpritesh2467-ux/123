import React from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES, PROFESSIONALS } from '../../data/mockData';
import { 
  Sparkles, 
  Gem, 
  Layers, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  Compass,
  FileCheck2
} from 'lucide-react';

export const JewelleryServicesPage: React.FC = () => {
  const { openBookingFlow, navigateTo, openCustomizeModal } = useApp();

  const jewelleryServices = SERVICES.filter((s) => s.category === 'jewellery_design' || s.type === 'jewellery');
  const jewellers = PROFESSIONALS.filter((p) => p.category === 'jewellery' || p.serviceCategory === 'jewellery' || p.category === 'both');

  return (
    <div className="bg-[#FAF6F2] min-h-screen">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-b from-[#FFFDFB] to-[#FAF6F2] border-b border-[#F0DDD2] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE8EB] text-[#5C1D2E] text-xs font-bold uppercase tracking-wider mb-3">
              <Gem className="w-3.5 h-3.5 text-[#B76E79]" />
              Bespoke Ateliers & CAD Studios
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#3E1120] mb-4">
              Jewellery Design & Consulting Services
            </h1>
            <p className="text-xs sm:text-base text-[#66454E] leading-relaxed">
              Transform your sketches, heirloom gold, and dream bridal visions into certified, BIS Hallmarked fine jewellery crafted by master CAD designers and GIA gemologists.
            </p>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8">
            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <Layers className="w-5 h-5 text-[#C59B27]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">3D CAD Renders</span>
                <span className="text-[#7A5B64]">Photorealistic preview in 48h</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#B76E79]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">100% BIS Hallmarked</span>
                <span className="text-[#7A5B64]">Govt. verified metal purity</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <RotateCcw className="w-5 h-5 text-[#5C1D2E]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">Heirloom Remodel</span>
                <span className="text-[#7A5B64]">Repurpose ancestral gold</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-[#EADBCE] flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#5C1D2E] shrink-0">
                <FileCheck2 className="w-5 h-5 text-[#C59B27]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#3E1120] block">Certified Stones</span>
                <span className="text-[#7A5B64]">IGI & GIA certified diamonds</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services List Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B76E79] block mb-2">
            Tailored Ateliers
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
            Our Jewellery Design Packages
          </h2>
          <p className="text-xs sm:text-sm text-[#66454E] mt-2">
            Book an in-person atelier session or a digital video consultation with our senior designers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {jewelleryServices.map((service) => (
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
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#3E1120]/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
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

                  <div className="space-y-1.5 pt-2 border-t border-[#F5E6DD]">
                    {(service.highlights || service.inclusions || []).map((hl, i) => (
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
                    Book Consult
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Master Jewellers Profile */}
        <div className="bg-white rounded-3xl border border-[#EADBCE] p-8 sm:p-10 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#F4E6DE]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B76E79]">
                Couture Artisans
              </span>
              <h2 className="text-2xl font-serif font-bold text-[#3E1120]">
                Meet Our Master Jewellers & Gemologists
              </h2>
            </div>
            <p className="text-xs text-[#7A5B64] max-w-sm">
              Certified GIA gemologists and master CAD technicians with decades of heritage crafting experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jewellers.map((jeweller) => (
              <div
                key={jeweller.id}
                className="p-5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <img
                      src={jeweller.avatar}
                      alt={jeweller.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-[#C59B27]/50"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-[#3E1120]">{jeweller.name}</h4>
                        {(jeweller.isVerified || jeweller.verified) && (
                          <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
                        )}
                      </div>
                      <p className="text-xs text-[#7A5B64]">{jeweller.role}</p>
                      <div className="flex items-center gap-2 text-[11px] text-[#5C454D] mt-0.5">
                        <span className="flex items-center gap-0.5 text-[#C59B27] font-bold">
                          <Star className="w-3 h-3 fill-[#C59B27]" /> {jeweller.rating}
                        </span>
                        <span>•</span>
                        <span>{jeweller.experienceYears}+ Yrs Craft</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#66454E] line-clamp-2 mb-3">
                    {jeweller.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {jeweller.specialties.map((sp, i) => (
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
                  onClick={() => openBookingFlow(undefined, jeweller)}
                  className="w-full py-2.5 rounded-xl bg-[#5C1D2E] hover:bg-[#4A1525] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Consult with {jeweller.name.split(' ')[0]}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Bespoke Journey */}
        <div className="bg-[#FCF8F5] rounded-3xl border border-[#ECD9CE] p-8 sm:p-12 mb-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B76E79] block mb-2">
              From Concept to Masterpiece
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
              The 4-Step Bespoke Journey
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-[#EADBCE] text-center">
              <span className="w-10 h-10 rounded-full bg-[#5C1D2E] text-white text-sm font-serif font-bold flex items-center justify-center mx-auto mb-3 shadow-sm">
                01
              </span>
              <h4 className="text-sm font-bold text-[#3E1120] mb-1">Sketch & Inspiration</h4>
              <p className="text-xs text-[#7A5B64]">
                Share your moodboard, diamond specs, metal preference, or heirloom gold to melt down.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#EADBCE] text-center">
              <span className="w-10 h-10 rounded-full bg-[#5C1D2E] text-white text-sm font-serif font-bold flex items-center justify-center mx-auto mb-3 shadow-sm">
                02
              </span>
              <h4 className="text-sm font-bold text-[#3E1120] mb-1">3D CAD & Render</h4>
              <p className="text-xs text-[#7A5B64]">
                Receive micro-millimeter accurate 3D CAD renders and digital video renders from every angle.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#EADBCE] text-center">
              <span className="w-10 h-10 rounded-full bg-[#5C1D2E] text-white text-sm font-serif font-bold flex items-center justify-center mx-auto mb-3 shadow-sm">
                03
              </span>
              <h4 className="text-sm font-bold text-[#3E1120] mb-1">Handcrafting & Setting</h4>
              <p className="text-xs text-[#7A5B64]">
                Our generational artisans cast pure gold, precision micro-set diamonds, and hand polish.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#EADBCE] text-center">
              <span className="w-10 h-10 rounded-full bg-[#5C1D2E] text-white text-sm font-serif font-bold flex items-center justify-center mx-auto mb-3 shadow-sm">
                04
              </span>
              <h4 className="text-sm font-bold text-[#3E1120] mb-1">Hallmark & Delivery</h4>
              <p className="text-xs text-[#7A5B64]">
                Laser BIS Hallmarked, certified by IGI, and delivered in our tamper-proof luxury case.
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigateTo('designs')}
              className="px-8 py-3 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
            >
              Browse Customizable Design Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
