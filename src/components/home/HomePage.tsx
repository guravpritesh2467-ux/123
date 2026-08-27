import React from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES, PRODUCTS, PROFESSIONALS, REVIEWS, DESIGNS_SHOWCASE } from '../../data/mockData';
import { ProductCard } from '../products/ProductCard';
import { 
  Sparkles, 
  ShoppingBag, 
  Calendar, 
  Gem, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  Layers, 
  Truck, 
  Award, 
  Heart,
  Sliders,
  UserCheck,
  ChevronRight,
  Gift
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { 
    navigateTo, 
    openBookingFlow, 
    openCustomizeModal, 
    viewProductDetail,
    openQuickView 
  } = useApp();

  const featuredMakeupServices = SERVICES.filter((s) => s.category === 'makeup' || s.type === 'makeup').slice(0, 3);
  const featuredJewelleryServices = SERVICES.filter((s) => s.category === 'jewellery_design' || s.type === 'jewellery').slice(0, 3);
  const trendingProducts = PRODUCTS.slice(0, 4);
  const showcaseDesigns = DESIGNS_SHOWCASE.slice(0, 3);
  const topProfessionals = PROFESSIONALS.slice(0, 4);

  return (
    <div className="bg-[#FAF6F2] overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-b from-[#FFFDFB] via-[#FCF8F5] to-[#FAF6F2] pt-8 sm:pt-14 pb-16 border-b border-[#F0DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Brand Tagline Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCE8EB] border border-[#F4D0D7] shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#B76E79]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#5C1D2E]">
                  BEAUTY. JEWELRY. YOU.
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#3E1120] leading-[1.15] tracking-tight">
                Your beauty and jewellery, <br className="hidden sm:inline" />
                <span className="text-[#5C1D2E] italic">beautifully</span> taken care of.
              </h1>

              {/* Supporting Subheadline */}
              <p className="text-sm sm:text-base text-[#66454E] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                India’s premier luxury ecosystem uniting verified celebrity makeup artists, bespoke 3D CAD jewellery designers, and certified hallmarked gold & diamond shopping.
              </p>

              {/* Primary Call-to-Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => openBookingFlow()}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-xs sm:text-sm font-bold shadow-xl shadow-[#5C1D2E]/20 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#E6C280]" />
                  <span>Book a Makeup Service</span>
                </button>

                <button
                  onClick={() => navigateTo('shop')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white hover:bg-[#FAF3EF] text-[#3E1120] border border-[#E0CFBF] text-xs sm:text-sm font-bold shadow-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#B76E79]" />
                  <span>Shop Jewellery</span>
                </button>

                <button
                  onClick={() => navigateTo('designs')}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-[#FAF3EF] hover:bg-[#F2E5DC] text-[#5C1D2E] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Sliders className="w-4 h-4 text-[#C59B27]" />
                  <span>Customize a Design</span>
                </button>
              </div>

              {/* Trust Strip */}
              <div className="pt-6 border-t border-[#F2E3DA] grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span className="text-xs font-semibold text-[#5C454D]">Verified Stylists</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span className="text-xs font-semibold text-[#5C454D]">BIS Hallmarked</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span className="text-xs font-semibold text-[#5C454D]">Insured Transit</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-[#C59B27] text-[#C59B27] shrink-0" />
                  <span className="text-xs font-semibold text-[#5C454D]">4.9★ Ratings</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Card */}
                <div className="aspect-4/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#FAF4F0] relative">
                  <img
                    src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=1000&q=80"
                    alt="Adornify Luxury Bridal and Fine Jewellery"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Floating Glassmorphic Tag */}
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/40 text-xs shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#B76E79] tracking-wider block">
                          Royal Bridal Package
                        </span>
                        <h4 className="font-bold text-[#3E1120]">HD Makeup & Polki Choker Suite</h4>
                      </div>
                      <span className="text-xs font-bold text-[#5C1D2E] bg-[#FCE8EB] px-2.5 py-1 rounded-full">
                        At-Home Service
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Card: Verified Partner */}
                <div className="absolute -top-4 -left-4 sm:-left-6 bg-white p-3.5 rounded-2xl shadow-xl border border-[#ECD9CE] flex items-center gap-3 animate-bounce-slow">
                  <div className="w-10 h-10 rounded-full bg-[#FCE8EB] flex items-center justify-center text-[#5C1D2E] font-bold text-xs">
                    ★ 5.0
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Celebrity Artist</span>
                    <span className="text-xs font-bold text-[#3E1120]">Meera Rajput Available</span>
                  </div>
                </div>

                {/* Floating Micro Card: 100% Insured Delivery */}
                <div className="absolute -bottom-4 -right-4 bg-white p-3.5 rounded-2xl shadow-xl border border-[#ECD9CE] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FAF3EF] flex items-center justify-center text-[#C59B27]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">IGI Certified</span>
                    <span className="text-xs font-bold text-[#3E1120]">Natural Diamonds</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK SERVICE CATEGORIES (Visual Gateway) */}
      <section className="py-12 bg-white border-b border-[#F0DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B76E79] block mb-1">
              Explore The Ecosystem
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
              What Would You Like To Adorn Today?
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {[
              {
                title: 'Bridal Makeup',
                desc: 'At-home & venue luxury',
                img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80',
                action: () => navigateTo('makeup')
              },
              {
                title: 'Party & Glam',
                desc: 'Cocktail, sangeet & HD',
                img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80',
                action: () => navigateTo('makeup')
              },
              {
                title: 'Bespoke 3D CAD',
                desc: 'Custom gold & diamond',
                img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=400&q=80',
                action: () => navigateTo('designs')
              },
              {
                title: 'Ready Jewellery',
                desc: 'BIS Hallmarked gold',
                img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80',
                action: () => navigateTo('shop')
              },
              {
                title: 'Heirloom Remodel',
                desc: 'Vintage gold recast',
                img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=400&q=80',
                action: () => navigateTo('jewellery')
              },
              {
                title: 'Jewellery Styling',
                desc: 'Bridal trousseau consult',
                img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=400&q=80',
                action: () => navigateTo('jewellery')
              }
            ].map((cat, i) => (
              <div
                key={i}
                onClick={cat.action}
                className="group p-4 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] hover:border-[#5C1D2E] hover:shadow-lg hover:shadow-[#5C1D2E]/5 transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-2xl overflow-hidden mb-3 border border-[#E2D0C3] group-hover:scale-105 transition-transform">
                  <img src={cat.img} alt={cat.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xs font-bold text-[#3E1120] group-hover:text-[#5C1D2E] transition-colors line-clamp-1">
                  {cat.title}
                </h3>
                <p className="text-[10px] text-[#7A5B64] mt-0.5">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MAKEUP SERVICES SPOTLIGHT */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B76E79]">
                Urban Company-Style Simplicity
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120] mt-1">
                Luxury Makeup Services at Your Doorstep
              </h2>
            </div>
            <button
              onClick={() => navigateTo('makeup')}
              className="text-xs font-bold text-[#5C1D2E] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Explore All Makeup Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredMakeupServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl border border-[#EADBCE] overflow-hidden hover:border-[#C59B27] hover:shadow-xl hover:shadow-[#3E1120]/6 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-16/10 overflow-hidden bg-[#FAF4F0]">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#3E1120]/80 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                      {service.duration}
                    </span>
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#C59B27] text-xs font-extrabold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#C59B27]" />
                      {service.rating}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <h3 className="text-base font-serif font-bold text-[#3E1120]">
                      {service.name}
                    </h3>
                    <p className="text-xs text-[#66454E] leading-relaxed line-clamp-2">
                      {service.shortDescription}
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-[#F5E6DD]">
                      {(service.highlights || service.inclusions || []).slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-[#4A2D34]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#5C1D2E] shrink-0" />
                          <span className="truncate">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-0 flex items-center justify-between border-t border-[#F5E6DD]">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Package From</span>
                    <span className="text-base sm:text-lg font-serif font-bold text-[#5C1D2E]">
                      ₹{service.startingPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    onClick={() => openBookingFlow(service)}
                    className="px-5 py-2.5 bg-[#5C1D2E] hover:bg-[#4A1525] text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Book Artist
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. READY-MADE FINE JEWELLERY (SHOP NOW) */}
      <section className="py-14 sm:py-20 bg-white border-y border-[#F0DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B76E79]">
                100% Insured Transit
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120] mt-1">
                Curated Ready-to-Ship Fine Jewellery
              </h2>
            </div>
            <button
              onClick={() => navigateTo('shop')}
              className="text-xs font-bold text-[#5C1D2E] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Explore Complete Jewellery Vault</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. CUSTOM JEWELLERY DESIGN STUDIO (BESPOKE TEASER) */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#FAF6F2] to-[#FFFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#3E1120] text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            {/* Background Pattern Deco */}
            <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-[#5C1D2E]/40 blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5C1D2E] text-[#E6C280] text-xs font-bold uppercase tracking-wider">
                  <Sliders className="w-3.5 h-3.5" />
                  Bespoke 3D CAD Studio
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
                  Design Your Dream Piece <br />
                  <span className="text-[#E6C280] italic">or Customize Any Design</span>
                </h2>

                <p className="text-xs sm:text-sm text-[#FCE8EB] leading-relaxed max-w-xl">
                  Swap diamonds for Colombian emeralds, upgrade 18K to 22K yellow gold or Platinum 950, choose exact ring sizes, and engrave initials. Get an interactive photorealistic 3D CAD render in 48 hours.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <button
                    onClick={() => navigateTo('designs')}
                    className="px-6 py-3.5 rounded-xl bg-[#E6C280] hover:bg-[#D4AC60] text-[#3E1120] text-xs font-bold shadow-lg transition-transform hover:scale-[1.02] flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#5C1D2E]" />
                    <span>Browse Customizable Gallery</span>
                  </button>

                  <button
                    onClick={() => openCustomizeModal(DESIGNS_SHOWCASE[0])}
                    className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span>Request Custom CAD Quote</span>
                  </button>
                </div>
              </div>

              {/* Showcase mini cards on right */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                {showcaseDesigns.slice(0, 2).map((des) => (
                  <div
                    key={des.id}
                    onClick={() => openCustomizeModal(des)}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/15 hover:bg-white/20 transition-all cursor-pointer text-left"
                  >
                    <img src={des.image} alt={des.name} className="w-full aspect-square rounded-xl object-cover mb-2" />
                    <h4 className="text-xs font-bold text-white truncate">{des.name}</h4>
                    <span className="text-[10px] text-[#E6C280] font-semibold block">
                      Customizable • Est. ₹{des.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW ADORNIFY WORKS (4-STEP WORKFLOW) */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#F0DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B76E79] block mb-1">
              Seamless Luxury Experience
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
              How Adornify Works
            </h2>
            <p className="text-xs sm:text-sm text-[#66454E] mt-1">
              Effortless service booking and insured luxury jewellery shopping in 4 simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-[#FAF5F0] border border-[#ECD9CE] text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#5C1D2E] text-[#E6C280] font-serif text-lg font-bold flex items-center justify-center mx-auto mb-3 shadow-md">
                1
              </div>
              <h3 className="text-sm font-bold text-[#3E1120]">Select Service or Jewel</h3>
              <p className="text-xs text-[#7A5B64] leading-relaxed">
                Choose an at-home makeup package, ready-made jewellery piece, or bespoke 3D CAD design.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF5F0] border border-[#ECD9CE] text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#5C1D2E] text-[#E6C280] font-serif text-lg font-bold flex items-center justify-center mx-auto mb-3 shadow-md">
                2
              </div>
              <h3 className="text-sm font-bold text-[#3E1120]">Verified Master Match</h3>
              <p className="text-xs text-[#7A5B64] leading-relaxed">
                Select your preferred top-tier artist or let our algorithm pair you with certified available masters.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF5F0] border border-[#ECD9CE] text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#5C1D2E] text-[#E6C280] font-serif text-lg font-bold flex items-center justify-center mx-auto mb-3 shadow-md">
                3
              </div>
              <h3 className="text-sm font-bold text-[#3E1120]">Doorstep Session or 3D CAD</h3>
              <p className="text-xs text-[#7A5B64] leading-relaxed">
                Artist arrives at your doorstep on time with sanitized vanity kit, or review 3D CAD renders.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF5F0] border border-[#ECD9CE] text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#5C1D2E] text-[#E6C280] font-serif text-lg font-bold flex items-center justify-center mx-auto mb-3 shadow-md">
                4
              </div>
              <h3 className="text-sm font-bold text-[#3E1120]">Insured Delivery & Glow</h3>
              <p className="text-xs text-[#7A5B64] leading-relaxed">
                Tamper-proof BIS hallmarked gold delivery or radiant bridal look ready for your special moment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FEATURED ARTISTS & JEWELLERS */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B76E79]">
                Verified Master Artists
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120] mt-1">
                Meet Our Verified Directors & Stylists
              </h2>
            </div>
            <button
              onClick={() => navigateTo('makeup')}
              className="text-xs font-bold text-[#5C1D2E] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View All Artists</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topProfessionals.map((pro) => (
              <div
                key={pro.id}
                className="bg-white rounded-3xl border border-[#EADBCE] p-5 shadow-xs flex flex-col justify-between hover:border-[#C59B27] transition-colors"
              >
                <div>
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 border border-[#ECD9CE]">
                    <img src={pro.avatar} alt={pro.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#C59B27] text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-[#C59B27]" /> {pro.rating}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#3E1120]">{pro.name}</h3>
                  <p className="text-xs text-[#7A5B64]">{pro.role} • {pro.city}</p>
                  <p className="text-[11px] text-[#66454E] mt-2 line-clamp-2">{pro.bio}</p>
                </div>

                <button
                  onClick={() => openBookingFlow(undefined, pro)}
                  className="mt-4 w-full py-2.5 rounded-xl bg-[#FAF3EF] hover:bg-[#5C1D2E] text-[#5C1D2E] hover:text-white border border-[#ECD9CE] text-xs font-bold transition-colors cursor-pointer"
                >
                  Book Session
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT REVIEWS */}
      <section className="py-14 sm:py-20 bg-white border-y border-[#F0DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B76E79] block mb-1">
              Bridal & Client Love
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
              Loved by Brides, Loved by Connoisseurs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-[#FAF5F0] rounded-3xl border border-[#ECD9CE] p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex text-[#C59B27]">
                    {'★★★★★'.split('').map((s, i) => (
                      <span key={i}>{s}</span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A2D34] leading-relaxed italic">
                    “{review.comment || review.review}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECD9CE] flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.userName || review.author || 'Reviewer'}
                    className="w-10 h-10 rounded-full object-cover border border-[#C59B27]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#3E1120]">{review.userName || review.author}</h4>
                    <span className="text-[10px] text-[#7A5B64]">{review.serviceUsed || review.itemPurchasedOrBooked}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BECOME A PARTNER BANNER */}
      <section className="py-12 bg-gradient-to-r from-[#FAF6F2] to-[#FCE8EB] border-b border-[#F0DDD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-[#ECD9CE] p-8 sm:p-12 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B76E79]">
                Are You a Makeup Artist or Jeweller?
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
                Grow Your Luxury Business with Adornify
              </h3>
              <p className="text-xs sm:text-sm text-[#66454E]">
                Get verified, reach high-intent bridal clients, manage bookings seamlessly, and join India’s premier luxury craft guild.
              </p>
            </div>

            <button
              onClick={() => navigateTo('partner')}
              className="px-8 py-3.5 rounded-xl bg-[#5C1D2E] hover:bg-[#4A1525] text-white text-xs font-bold shadow-md shrink-0 cursor-pointer"
            >
              Apply to Become a Partner
            </button>
          </div>
        </div>
      </section>

      {/* 10. VIP NEWSLETTER & CONCIERGE */}
      <section className="py-14 sm:py-20 bg-[#FAF6F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="w-12 h-12 bg-[#FCE8EB] rounded-2xl flex items-center justify-center mx-auto text-[#5C1D2E] mb-2">
            <Gift className="w-6 h-6 text-[#B76E79]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
            Join the Adornify Privé Club
          </h2>
          <p className="text-xs sm:text-sm text-[#66454E] max-w-md mx-auto">
            Receive ₹2,500 welcome voucher on your first jewellery order and priority booking for bridal season.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to Adornify Privé!');
            }}
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="flex-1 p-3 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl hover:bg-[#4A1525] transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
