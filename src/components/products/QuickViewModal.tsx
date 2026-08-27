import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Star, 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';
import { motion } from 'motion/react';

export const QuickViewModal: React.FC = () => {
  const { 
    quickViewProduct, 
    closeQuickView, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    viewProductDetail,
    openBookingFlow 
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');

  if (!quickViewProduct) return null;

  const images = quickViewProduct.galleryImages || [quickViewProduct.image];
  const isWishlisted = isInWishlist(quickViewProduct.id);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#FFFDFB] w-full max-w-3xl rounded-3xl shadow-2xl border border-[#F2E3DA] overflow-hidden flex flex-col md:flex-row relative max-h-[90vh]"
      >
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-[#4A1525] shadow-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery on Left */}
        <div className="md:w-1/2 bg-[#FAF4F0] p-6 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-[#F0DDD2]">
          <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 border border-[#ECD9CE] bg-white">
            <img
              src={images[activeImageIndex] || quickViewProduct.image}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          {images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-[#5C1D2E] scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info on Right */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold tracking-widest text-[#B76E79] uppercase">
                {quickViewProduct.material}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-[#C59B27]">
                <Star className="w-3.5 h-3.5 fill-[#C59B27]" />
                <span>{quickViewProduct.rating} ({quickViewProduct.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#3E1120] mb-2 leading-tight">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl font-serif font-bold text-[#5C1D2E]">
                ₹{quickViewProduct.price.toLocaleString('en-IN')}
              </span>
              {quickViewProduct.originalPrice && (
                <span className="text-sm text-[#A4828A] line-through">
                  ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {quickViewProduct.discountPercent && (
                <span className="px-2 py-0.5 rounded-full bg-[#FCE8EB] text-[#7A1E34] text-xs font-bold">
                  {quickViewProduct.discountPercent}% OFF
                </span>
              )}
            </div>

            <p className="text-xs text-[#66454E] leading-relaxed mb-4">
              {quickViewProduct.description}
            </p>

            {/* Size options if applicable */}
            {quickViewProduct.sizesAvailable && (
              <div className="mb-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-2">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizesAvailable.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'border-[#5C1D2E] bg-[#5C1D2E] text-white'
                          : 'border-[#E0D0C5] bg-white text-[#4A3238] hover:border-[#C59B27]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Trust highlights */}
            <div className="p-3 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] text-[11px] text-[#66454E] space-y-1.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>Govt. BIS Hallmarked Gold & Certified Diamonds</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>Insured Doorstep Delivery in {quickViewProduct.deliveryDays} Days</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2 pt-4 border-t border-[#F4E6DE]">
            <div className="flex gap-2">
              <button
                onClick={() => {
                  addToCart(quickViewProduct, 1, selectedSize);
                  closeQuickView();
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-[#5C1D2E] hover:bg-[#4A1525] text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-[#E6C280]" />
                Add to Shopping Bag
              </button>

              <button
                onClick={() => toggleWishlist(quickViewProduct.id)}
                className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#5C1D2E] bg-[#FCE8EB] text-[#5C1D2E]'
                    : 'border-[#E0D0C5] bg-white text-[#4A1525] hover:bg-[#FAF5F0]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              onClick={() => {
                closeQuickView();
                viewProductDetail(quickViewProduct);
              }}
              className="w-full py-2 text-center text-xs font-bold text-[#5C1D2E] hover:text-[#3E1120] flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>View Full Specifications & Matching Looks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
