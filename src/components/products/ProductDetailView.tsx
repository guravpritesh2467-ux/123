import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { PRODUCTS } from '../../data/mockData';
import { ProductCard } from './ProductCard';
import { 
  Star, 
  ShoppingBag, 
  Heart, 
  Share2, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Sparkles, 
  Check, 
  MapPin, 
  CalendarCheck, 
  ArrowLeft, 
  Info,
  Award
} from 'lucide-react';

interface ProductDetailViewProps {
  product: Product;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product }) => {
  const { 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    navigateTo, 
    openBookingFlow, 
    showToast 
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizesAvailable ? product.sizesAvailable[0] : 'Standard'
  );
  const [pincodeCheck, setPincodeCheck] = useState('400050');
  const [deliveryResult, setDeliveryResult] = useState<string | null>('Fast Delivery: Tomorrow by 4 PM (Insured Courier)');
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'shipping'>('details');

  const images = product.galleryImages || [product.image];
  const isWishlisted = isInWishlist(product.id);

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincodeCheck.length === 6) {
      setDeliveryResult(`Guaranteed delivery to ${pincodeCheck} in 2-3 business days.`);
    } else {
      setDeliveryResult('Please enter a valid 6-digit pincode.');
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Link Copied', 'Product link copied to your clipboard.', 'info');
  };

  const similarProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-[#7A5B64] mb-8 overflow-x-auto pb-1">
        <button
          onClick={() => navigateTo('home')}
          className="hover:text-[#5C1D2E] transition-colors cursor-pointer"
        >
          Home
        </button>
        <span>/</span>
        <button
          onClick={() => navigateTo('shop')}
          className="hover:text-[#5C1D2E] transition-colors cursor-pointer"
        >
          Shop Jewellery
        </button>
        <span>/</span>
        <span className="text-[#3E1120] font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Grid: Gallery + Product Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Side: Large Gallery (5 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square w-full rounded-3xl overflow-hidden bg-[#FAF4F0] border border-[#ECD9CE] shadow-sm relative">
            <img
              src={images[activeImageIndex] || product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#5C1D2E] text-white text-xs font-bold uppercase tracking-wider shadow-md">
                New Arrival
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-[#5C1D2E] ring-2 ring-[#5C1D2E]/20 scale-105'
                      : 'border-[#EADBCE] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Hallmark Trust Assurance */}
          <div className="p-4 rounded-2xl bg-[#FCF8F5] border border-[#ECD9CE] flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-[#5C1D2E] text-[#E6C280] shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-xs">
              <h4 className="font-bold text-[#3E1120]">Certified BIS Hallmarked Quality</h4>
              <p className="text-[#7A5B64] mt-0.5">
                Every jewel is laser-inscribed with BIS purity standards and accompanied by IGI diamond verification certificates.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Product Details & Purchase Actions (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold tracking-widest text-[#B76E79] uppercase">
                {product.material} • {product.occasion}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2 rounded-full border border-[#E0D0C5] text-[#5C454D] hover:bg-[#FAF3EF] transition-colors cursor-pointer"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-full border transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'border-[#5C1D2E] bg-[#FCE8EB] text-[#5C1D2E]'
                      : 'border-[#E0D0C5] text-[#5C454D] hover:bg-[#FAF3EF]'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120] mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2.5 text-xs mb-4">
              <div className="flex items-center gap-1 px-2.5 py-1 bg-[#FAF3EF] border border-[#ECD9CE] rounded-full font-bold text-[#C59B27]">
                <Star className="w-3.5 h-3.5 fill-[#C59B27]" />
                <span>{product.rating}</span>
              </div>
              <span className="text-[#8C6B75]">•</span>
              <span className="text-[#66454E] font-medium">{product.reviewsCount} Customer Reviews</span>
              <span className="text-[#8C6B75]">•</span>
              <span className="text-[#2D7A4D] font-bold">100% In Stock & Insured</span>
            </div>

            {/* Price section */}
            <div className="p-4 rounded-2xl bg-[#FCF7F4] border border-[#ECD8CC] mb-6">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-serif font-bold text-[#5C1D2E]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#A4828A] line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.discountPercent && (
                  <span className="px-2.5 py-1 rounded-full bg-[#5C1D2E] text-white text-xs font-bold">
                    Save {product.discountPercent}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#7A5B64] mt-1">
                Price includes 3% GST, Luxury Velvet Presentation Case & Lifetime Maintenance.
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#5C454D] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Sizes selector if available */}
            {product.sizesAvailable && (
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5C454D]">
                    Choose Dimension / Size
                  </label>
                  <span className="text-[11px] text-[#B76E79] underline cursor-pointer">
                    Ring & Choker Sizing Guide
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizesAvailable.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'border-[#5C1D2E] bg-[#5C1D2E] text-white shadow-xs'
                          : 'border-[#E0D0C5] bg-white text-[#4A3238] hover:border-[#C59B27]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Purchase CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => addToCart(product, 1, selectedSize)}
                className="py-3.5 px-6 rounded-xl bg-[#FAF3EF] hover:bg-[#F2E5DC] text-[#5C1D2E] border border-[#ECD9CE] text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#B76E79]" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                onClick={() => {
                  addToCart(product, 1, selectedSize);
                  navigateTo('checkout');
                }}
                className="py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-xs font-bold shadow-lg shadow-[#5C1D2E]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Buy Now (Instant Checkout)</span>
              </button>
            </div>

            {/* Pincode Delivery Check */}
            <div className="p-4 rounded-2xl bg-white border border-[#EADBCE] space-y-2 mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-[#5C454D] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#B76E79]" /> Check Delivery & Doorstep Trial
              </label>
              <form onSubmit={handleCheckPincode} className="flex gap-2">
                <input
                  type="text"
                  value={pincodeCheck}
                  onChange={(e) => setPincodeCheck(e.target.value)}
                  placeholder="Enter 6-digit Pincode"
                  maxLength={6}
                  className="flex-1 p-2.5 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Verify
                </button>
              </form>
              {deliveryResult && (
                <p className="text-xs font-semibold text-[#2D7A4D] flex items-center gap-1 pt-1">
                  <Check className="w-3.5 h-3.5" /> {deliveryResult}
                </p>
              )}
            </div>

            {/* Pair with Makeup Service Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FDF5F7] to-[#FAF3EF] border border-[#ECD0D8] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#5C1D2E] text-[#E6C280] shrink-0">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#3E1120]">Booking for a Wedding or Gala?</h4>
                  <p className="text-[11px] text-[#7A5B64]">
                    Pair this jewellery with a verified celebrity makeup artist.
                  </p>
                </div>
              </div>
              <button
                onClick={() => openBookingFlow()}
                className="px-3.5 py-2 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shrink-0 hover:bg-[#4A1525] cursor-pointer"
              >
                Book Artist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs: Specifications, Reviews, Shipping */}
      <div className="mt-16 pt-10 border-t border-[#F2E5DC]">
        <div className="flex border-b border-[#ECD9CE] gap-6 mb-6">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'details'
                ? 'text-[#5C1D2E] border-b-2 border-[#5C1D2E]'
                : 'text-[#8C6B75] hover:text-[#5C1D2E]'
            }`}
          >
            Jewellery Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'reviews'
                ? 'text-[#5C1D2E] border-b-2 border-[#5C1D2E]'
                : 'text-[#8C6B75] hover:text-[#5C1D2E]'
            }`}
          >
            Customer Reviews ({product.reviewsCount})
          </button>
          <button
            onClick={() => setActiveTab('shipping')}
            className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'shipping'
                ? 'text-[#5C1D2E] border-b-2 border-[#5C1D2E]'
                : 'text-[#8C6B75] hover:text-[#5C1D2E]'
            }`}
          >
            Insured Shipping & Returns
          </button>
        </div>

        {/* Tab 1: Specs */}
        {activeTab === 'details' && (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs">
              <div>
                <span className="text-[#8C6B75] block uppercase font-bold text-[10px]">Metal Purity</span>
                <span className="font-bold text-[#3E1120] text-sm mt-0.5 block">{product.specifications.metalPurity}</span>
              </div>
              <div>
                <span className="text-[#8C6B75] block uppercase font-bold text-[10px]">Diamond / Gemstone Carat</span>
                <span className="font-bold text-[#3E1120] text-sm mt-0.5 block">{product.specifications.diamondCarat || 'Certified Gemstones'}</span>
              </div>
              <div>
                <span className="text-[#8C6B75] block uppercase font-bold text-[10px]">Diamond Clarity & Color</span>
                <span className="font-bold text-[#3E1120] text-sm mt-0.5 block">{product.specifications.stoneClarity || 'Eye-Clean Flawless'}</span>
              </div>
              <div>
                <span className="text-[#8C6B75] block uppercase font-bold text-[10px]">Laboratory Certification</span>
                <span className="font-bold text-[#3E1120] text-sm mt-0.5 block">{product.specifications.certification}</span>
              </div>
              <div>
                <span className="text-[#8C6B75] block uppercase font-bold text-[10px]">Gross Weight</span>
                <span className="font-bold text-[#3E1120] text-sm mt-0.5 block">{product.specifications.weight}</span>
              </div>
              <div>
                <span className="text-[#8C6B75] block uppercase font-bold text-[10px]">Occasion & Styling</span>
                <span className="font-bold text-[#3E1120] text-sm mt-0.5 block">{product.occasion} • {product.style}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Reviews */}
        {activeTab === 'reviews' && (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-[#F4E6DE]">
              <div className="text-3xl font-serif font-bold text-[#3E1120]">4.95</div>
              <div>
                <div className="flex text-[#C59B27]">
                  {'★★★★★'.split('').map((s, i) => (
                    <span key={i}>{s}</span>
                  ))}
                </div>
                <span className="text-xs text-[#7A5B64]">Based on verified bride & client purchases</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-xs text-[#3E1120]">Sanjana Narang (Mumbai)</span>
                  <span className="text-[10px] text-[#8C6B75]">12 Aug 2026</span>
                </div>
                <p className="text-xs text-[#5C454D] leading-relaxed">
                  “The craftsmanship is exquisite. The diamonds have exceptional fire and the hallmark card matches the laser inscription on the gold shank. Delivery was seamless and discreetly guarded.”
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-xs text-[#3E1120]">Ritika Jain (Delhi NCR)</span>
                  <span className="text-[10px] text-[#8C6B75]">29 Jul 2026</span>
                </div>
                <p className="text-xs text-[#5C454D] leading-relaxed">
                  “Wore this for my sagan ceremony and received endless compliments. Adornify made sure it was delivered 2 days before my event with custom ring sizing.”
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Shipping */}
        {activeTab === 'shipping' && (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 space-y-4 text-xs text-[#5C454D] leading-relaxed">
            <h4 className="font-bold text-[#3E1120] text-sm">Insured Delivery & 15-Day Inspection Policy</h4>
            <p>
              All shipments are insured by Tata AIG / ICICI Lombard from the moment they leave our vaulted ateliers until handed over with an encrypted OTP delivery verification.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#66454E]">
              <li>Free 100% insured delivery across India in tamper-evident security containers.</li>
              <li>15-day no-questions-asked returns with full refund or exchange.</li>
              <li>Lifetime 100% gold exchange and 90% diamond buyback value guarantee.</li>
            </ul>
          </div>
        )}
      </div>

      {/* Similar Curations */}
      <div className="mt-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#B76E79]">
              Matching Elegance
            </span>
            <h3 className="text-xl font-serif font-bold text-[#3E1120]">
              You May Also Love
            </h3>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-[#5C1D2E] hover:underline cursor-pointer"
          >
            View Entire Vault
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {similarProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
