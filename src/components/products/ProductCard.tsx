import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { 
  Heart, 
  ShoppingBag, 
  Eye, 
  Star, 
  Sparkles, 
  ShieldCheck, 
  Check 
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const { 
    viewProductDetail, 
    openQuickView, 
    addToCart, 
    toggleWishlist, 
    isInWishlist,
    navigateTo 
  } = useApp();

  const [isHovered, setIsHovered] = useState(false);
  const isWishlisted = isInWishlist(product.id);

  const displayImage = isHovered && product.galleryImages && product.galleryImages[1] 
    ? product.galleryImages[1] 
    : product.image;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group bg-white rounded-2xl sm:rounded-3xl border border-[#EADBCE] overflow-hidden hover:border-[#C59B27] hover:shadow-xl hover:shadow-[#3E1120]/6 transition-all duration-300 flex flex-col ${className}`}
    >
      {/* Product Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[#FAF4F0] cursor-pointer" onClick={() => viewProductDetail(product)}>
        <img
          src={displayImage}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isNew && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#5C1D2E] text-white text-[10px] font-bold tracking-wider uppercase shadow-xs">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#C59B27] text-[#2D0C15] text-[10px] font-extrabold tracking-wider uppercase shadow-xs">
              Bestseller
            </span>
          )}
          {product.discountPercent && (
            <span className="px-2 py-0.5 rounded-full bg-[#FAF3EF] text-[#7A1E34] border border-[#ECD9CE] text-[10px] font-bold">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-20 cursor-pointer ${
            isWishlisted
              ? 'bg-[#5C1D2E] text-white'
              : 'bg-white/80 hover:bg-white text-[#4A1525] shadow-xs'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Hover Button (Desktop) */}
        <div className="absolute bottom-3 left-3 right-3 hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
            className="flex-1 py-2 px-3 rounded-xl bg-white/90 hover:bg-white text-[#3E1120] text-xs font-bold shadow-md flex items-center justify-center gap-1.5 backdrop-blur-sm cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#B76E79]" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Material & Rating */}
          <div className="flex items-center justify-between text-[11px] text-[#7A5B64] mb-1">
            <span className="truncate">{product.material}</span>
            <span className="flex items-center gap-1 font-bold text-[#C59B27] shrink-0">
              <Star className="w-3 h-3 fill-[#C59B27]" />
              {product.rating} ({product.reviewsCount})
            </span>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => viewProductDetail(product)}
            className="text-sm font-bold text-[#3E1120] hover:text-[#5C1D2E] transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </h3>

          {/* Customization Badge */}
          {product.customizable && (
            <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-[#8E505E]">
              <Sparkles className="w-3 h-3 text-[#C59B27]" />
              <span>Custom metals & stones available</span>
            </div>
          )}
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 border-t border-[#F5E6DD]">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-base sm:text-lg font-serif font-bold text-[#5C1D2E]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#A4828A] line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => addToCart(product)}
              className="py-2.5 px-3 rounded-xl bg-[#FAF3EF] hover:bg-[#F2E5DC] text-[#4A1525] border border-[#ECD9CE] text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#B76E79]" />
              <span>Add</span>
            </button>

            <button
              onClick={() => {
                addToCart(product);
                navigateTo('checkout');
              }}
              className="py-2.5 px-3 rounded-xl bg-[#5C1D2E] hover:bg-[#4A1525] text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center cursor-pointer"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
