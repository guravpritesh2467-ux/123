import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SERVICES, PRODUCTS, DESIGNS_SHOWCASE, PROFESSIONALS } from '../../data/mockData';
import { 
  Search, 
  X, 
  Sparkles, 
  ShoppingBag, 
  User, 
  ArrowRight, 
  Star, 
  Clock 
} from 'lucide-react';
import { motion } from 'motion/react';

export const GlobalSearchModal: React.FC = () => {
  const { 
    isSearchOpen, 
    setIsSearchOpen, 
    navigateTo, 
    viewProductDetail, 
    openBookingFlow, 
    openCustomizeModal 
  } = useApp();

  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();

    const matchedServices = SERVICES.filter(
      (s) => s.name.toLowerCase().includes(q) || s.shortDescription.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    );

    const matchedProducts = PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.material.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.style.toLowerCase().includes(q)
    );

    const matchedDesigns = DESIGNS_SHOWCASE.filter(
      (d) => d.name.toLowerCase().includes(q) || d.tags.some(t => t.toLowerCase().includes(q)) || d.category.toLowerCase().includes(q)
    );

    const matchedPros = PROFESSIONALS.filter(
      (pr) => pr.name.toLowerCase().includes(q) || pr.role.toLowerCase().includes(q) || pr.specialties.some(sp => sp.toLowerCase().includes(q))
    );

    return {
      services: matchedServices,
      products: matchedProducts,
      designs: matchedDesigns,
      professionals: matchedPros,
      totalCount: matchedServices.length + matchedProducts.length + matchedDesigns.length + matchedPros.length
    };
  }, [query]);

  if (!isSearchOpen) return null;

  const popularSearches = [
    'Bridal Makeup',
    'Solitaire Diamond Ring',
    'Polki Choker',
    'Meera Rajput',
    '18K Rose Gold',
    'Cocktail Glam',
    'Tennis Bracelet'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="bg-[#FFFDFB] w-full max-w-3xl rounded-3xl shadow-2xl border border-[#F2E3DA] overflow-hidden flex flex-col max-h-[82vh]"
      >
        {/* Search Input Box */}
        <div className="p-4 sm:p-6 border-b border-[#F2E3DA] flex items-center gap-3 bg-[#FCF8F5]">
          <Search className="w-5 h-5 text-[#B76E79] shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search makeup, jewellery, designs, verified artists..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm sm:text-base text-[#2D0C15] font-medium outline-none placeholder-[#A07C86]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#8C6B75] hover:text-[#2D0C15] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="px-3 py-1.5 rounded-full bg-[#F2E5DC] text-[#4A1525] text-xs font-bold hover:bg-[#E8D8CC] transition-colors cursor-pointer"
          >
            Esc
          </button>
        </div>

        {/* Results / Suggestions Area */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {!query.trim() ? (
            /* Default Suggestions */
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6B75] block mb-3">
                Trending Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-1.5 rounded-full bg-[#FAF3EF] hover:bg-[#F2E5DC] text-xs font-semibold text-[#4A2D34] border border-[#EADBCE] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Quick Categories */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                <div
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateTo('makeup');
                  }}
                  className="p-3.5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] hover:border-[#C59B27] cursor-pointer transition-all"
                >
                  <Sparkles className="w-5 h-5 text-[#B76E79] mb-1.5" />
                  <div className="text-xs font-bold text-[#3E1120]">Makeup Services</div>
                  <div className="text-[10px] text-[#7A5B64]">Bridal, Party & HD</div>
                </div>

                <div
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateTo('shop');
                  }}
                  className="p-3.5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] hover:border-[#C59B27] cursor-pointer transition-all"
                >
                  <ShoppingBag className="w-5 h-5 text-[#B76E79] mb-1.5" />
                  <div className="text-xs font-bold text-[#3E1120]">Ready-Made Shop</div>
                  <div className="text-[10px] text-[#7A5B64]">Certified Diamonds & Gold</div>
                </div>

                <div
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateTo('designs');
                  }}
                  className="p-3.5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] hover:border-[#C59B27] cursor-pointer transition-all"
                >
                  <Sparkles className="w-5 h-5 text-[#C59B27] mb-1.5" />
                  <div className="text-xs font-bold text-[#3E1120]">Bespoke Designs</div>
                  <div className="text-[10px] text-[#7A5B64]">Customizable Gallery</div>
                </div>

                <div
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateTo('jewellery');
                  }}
                  className="p-3.5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] hover:border-[#C59B27] cursor-pointer transition-all"
                >
                  <User className="w-5 h-5 text-[#B76E79] mb-1.5" />
                  <div className="text-xs font-bold text-[#3E1120]">Master Consults</div>
                  <div className="text-[10px] text-[#7A5B64]">CAD Jewellers & Stylists</div>
                </div>
              </div>
            </div>
          ) : searchResults?.totalCount === 0 ? (
            <div className="text-center py-10 text-[#7A5B64]">
              <Search className="w-10 h-10 mx-auto text-[#CBB2A6] mb-2 opacity-60" />
              <h4 className="text-base font-bold text-[#3E1120]">No results found for "{query}"</h4>
              <p className="text-xs text-[#8C6B75] mt-1">Try searching for bridal makeup, rings, necklaces, or artists.</p>
            </div>
          ) : (
            /* Live Grouped Results */
            <div className="space-y-6">
              {/* Matched Services */}
              {searchResults && searchResults.services.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#7A5B64] pb-2 border-b border-[#F4E6DE] mb-3">
                    <span>Services ({searchResults.services.length})</span>
                  </div>
                  <div className="space-y-2">
                    {searchResults.services.map((srv) => (
                      <div
                        key={srv.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          openBookingFlow(srv);
                        }}
                        className="p-3 rounded-xl bg-white border border-[#EADBCE] hover:border-[#5C1D2E] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img src={srv.image} alt={srv.name} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <h5 className="text-xs font-bold text-[#3E1120]">{srv.name}</h5>
                            <p className="text-[11px] text-[#7A5B64] line-clamp-1">{srv.shortDescription}</p>
                            <span className="text-[10px] font-bold text-[#5C1D2E]">From ₹{srv.startingPrice.toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-[#5C1D2E] flex items-center gap-1 shrink-0">
                          Book <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Products */}
              {searchResults && searchResults.products.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#7A5B64] pb-2 border-b border-[#F4E6DE] mb-3">
                    <span>Ready-Made Jewellery ({searchResults.products.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {searchResults.products.map((prod) => (
                      <div
                        key={prod.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          viewProductDetail(prod);
                        }}
                        className="p-3 rounded-xl bg-white border border-[#EADBCE] hover:border-[#5C1D2E] flex items-center gap-3 cursor-pointer transition-colors"
                      >
                        <img src={prod.image} alt={prod.name} className="w-14 h-14 rounded-lg object-cover" />
                        <div className="min-w-0 flex-1">
                          <h5 className="text-xs font-bold text-[#3E1120] truncate">{prod.name}</h5>
                          <p className="text-[10px] text-[#7A5B64] truncate">{prod.material}</p>
                          <div className="text-xs font-bold text-[#5C1D2E] mt-0.5">
                            ₹{prod.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Designs */}
              {searchResults && searchResults.designs.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#7A5B64] pb-2 border-b border-[#F4E6DE] mb-3">
                    <span>Design Showcase ({searchResults.designs.length})</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {searchResults.designs.map((des) => (
                      <div
                        key={des.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          openCustomizeModal(des);
                        }}
                        className="p-3 rounded-xl bg-white border border-[#EADBCE] hover:border-[#5C1D2E] flex items-center gap-3 cursor-pointer transition-colors"
                      >
                        <img src={des.image} alt={des.name} className="w-14 h-14 rounded-lg object-cover" />
                        <div className="min-w-0 flex-1">
                          <h5 className="text-xs font-bold text-[#3E1120] truncate">{des.name}</h5>
                          <p className="text-[10px] text-[#B76E79] font-semibold">Customize Options Available</p>
                          <div className="text-xs font-bold text-[#5C1D2E] mt-0.5">
                            Est. ₹{des.price.toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Professionals */}
              {searchResults && searchResults.professionals.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#7A5B64] pb-2 border-b border-[#F4E6DE] mb-3">
                    <span>Verified Directors & Artists ({searchResults.professionals.length})</span>
                  </div>
                  <div className="space-y-2">
                    {searchResults.professionals.map((pr) => (
                      <div
                        key={pr.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          openBookingFlow(undefined, pr);
                        }}
                        className="p-3 rounded-xl bg-white border border-[#EADBCE] hover:border-[#5C1D2E] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <img src={pr.avatar} alt={pr.name} className="w-10 h-10 rounded-full object-cover border border-[#C59B27]" />
                          <div>
                            <h5 className="text-xs font-bold text-[#3E1120]">{pr.name}</h5>
                            <p className="text-[10px] text-[#7A5B64]">{pr.role} • {pr.city}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-[#5C1D2E] bg-[#FAF3EF] px-2.5 py-1 rounded-full border border-[#ECD9CE]">
                          ★ {pr.rating}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
