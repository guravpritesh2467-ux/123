import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DESIGNS_SHOWCASE } from '../../data/mockData';
import { DesignShowcase } from '../../types';
import { 
  Sparkles, 
  Sliders, 
  Heart, 
  Layers, 
  ArrowRight, 
  Share2, 
  ShieldCheck,
  Search,
  Gem,
  Plus
} from 'lucide-react';

export const DesignsGalleryPage: React.FC = () => {
  const { openCustomizeModal, showToast } = useApp();

  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [likedDesigns, setLikedDesigns] = useState<string[]>([]);

  const toggleLike = (id: string) => {
    if (likedDesigns.includes(id)) {
      setLikedDesigns(likedDesigns.filter((d) => d !== id));
    } else {
      setLikedDesigns([...likedDesigns, id]);
      showToast('Saved to Moodboard', 'Design saved to your inspiration board.', 'success');
    }
  };

  const handleShare = (design: DesignShowcase) => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Design Link Copied', `Link for ${design.name} copied to clipboard.`, 'info');
  };

  const categories = [
    { id: 'all', label: 'All Curations' },
    { id: 'Bridal Set', label: 'Bridal Sets' },
    { id: 'Necklace', label: 'Polki & Chokers' },
    { id: 'Ring', label: 'Solitaire Rings' },
    { id: 'Earrings', label: 'Jhumkas & Chandbalis' },
    { id: 'Bangle', label: 'Kadas & Bracelets' },
  ];

  const filteredDesigns = DESIGNS_SHOWCASE.filter((item) => {
    if (selectedTag === 'all') return true;
    return item.category.toLowerCase().includes(selectedTag.toLowerCase()) || 
      item.tags.some(t => t.toLowerCase().includes(selectedTag.toLowerCase()));
  });

  return (
    <div className="bg-[#FAF6F2] min-h-screen">
      {/* Hero Banner */}
      <div className="bg-gradient-to-b from-[#FFFDFB] to-[#FAF6F2] border-b border-[#F0DDD2] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FCE8EB] text-[#5C1D2E] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#B76E79]" />
            Bespoke Inspiration Gallery
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#3E1120] mb-4">
            Customizable Design Vault
          </h1>
          <p className="text-xs sm:text-base text-[#66454E] leading-relaxed">
            Fall in love with an artisan concept, then customize the gold purity, center gemstones, carat size, and custom engravings to match your taste & budget.
          </p>

          {/* Start from scratch banner */}
          <div className="mt-8 p-4 rounded-2xl bg-white border border-[#EADBCE] shadow-sm inline-flex flex-col sm:flex-row items-center gap-4 text-left">
            <div className="p-2.5 rounded-xl bg-[#5C1D2E] text-[#E6C280] shrink-0">
              <Gem className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#3E1120]">Have your own drawing or reference image?</h4>
              <p className="text-[11px] text-[#7A5B64]">Upload directly to our bespoke master CAD studio for a free 48h 3D quote.</p>
            </div>
            <button
              onClick={() => openCustomizeModal(DESIGNS_SHOWCASE[0])}
              className="px-4 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shrink-0 hover:bg-[#4A1525] flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#E6C280]" />
              Start Bespoke Request
            </button>
          </div>
        </div>
      </div>

      {/* Gallery Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedTag(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedTag === cat.id
                  ? 'bg-[#5C1D2E] text-white shadow-md'
                  : 'bg-white text-[#5C454D] border border-[#EADBCE] hover:bg-[#FAF3EF]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry-Style Pinterest Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredDesigns.map((design) => {
            const isLiked = likedDesigns.includes(design.id);
            return (
              <div
                key={design.id}
                className="group bg-white rounded-3xl border border-[#EADBCE] overflow-hidden hover:border-[#C59B27] hover:shadow-xl hover:shadow-[#3E1120]/6 transition-all duration-300 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-4/3 overflow-hidden bg-[#FAF4F0]">
                  <img
                    src={design.image}
                    alt={design.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />

                  {/* Actions overlay */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10">
                    <button
                      onClick={() => handleShare(design)}
                      className="p-2 rounded-full bg-white/80 hover:bg-white text-[#4A1525] shadow-xs backdrop-blur-sm transition-colors cursor-pointer"
                      title="Share Design"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleLike(design.id)}
                      className={`p-2 rounded-full backdrop-blur-sm transition-all cursor-pointer ${
                        isLiked
                          ? 'bg-[#5C1D2E] text-white'
                          : 'bg-white/80 hover:bg-white text-[#4A1525] shadow-xs'
                      }`}
                      title="Save to Inspiration Board"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#3E1120]/80 backdrop-blur-sm text-[#E6C280] text-[10px] font-bold uppercase tracking-wider">
                    {design.category}
                  </span>
                </div>

                {/* Details Container */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#7A5B64] mb-1">
                      <span>Artisan: <strong className="text-[#3E1120]">{design.artisan}</strong></span>
                      <span className="text-[#8C6B75]">{design.customizationsCount || design.customizationCount || 0} Customizations Made</span>
                    </div>

                    <h3 className="text-base font-serif font-bold text-[#3E1120] mb-2">
                      {design.name}
                    </h3>

                    {/* Tag Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {design.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-full bg-[#FAF3EF] border border-[#ECD9CE] text-[10px] font-semibold text-[#5C1D2E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Customizable Options Preview */}
                    <div className="p-3 rounded-xl bg-[#FAF5F0] border border-[#ECD9CE] text-[11px] text-[#66454E] space-y-1">
                      <div className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#B76E79]" />
                        <span>Metals: {design.metalOptions.slice(0, 2).join(', ')} +more</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Gem className="w-3.5 h-3.5 text-[#C59B27]" />
                        <span>Stones: {design.gemstoneOptions.slice(0, 2).join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price & Customize Trigger */}
                  <div className="pt-3 border-t border-[#F5E6DD] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">
                        Base Production Estimate
                      </span>
                      <span className="text-base font-serif font-bold text-[#5C1D2E]">
                        ₹{design.price.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <button
                      onClick={() => openCustomizeModal(design)}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <Sliders className="w-3.5 h-3.5 text-[#E6C280]" />
                      <span>Customize This</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
