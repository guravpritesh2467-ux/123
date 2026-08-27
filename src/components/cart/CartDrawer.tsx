import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Heart, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    removeFromCart, 
    updateCartQuantity, 
    cartSubtotal, 
    cartTaxes, 
    cartGrandTotal, 
    toggleWishlist,
    navigateTo 
  } = useApp();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="bg-[#FFFDFB] w-full max-w-md h-full shadow-2xl flex flex-col border-l border-[#F0DDD2]"
      >
        {/* Header */}
        <div className="p-5 border-b border-[#F2E5DC] flex items-center justify-between bg-[#FCF8F5]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#B76E79]" />
            <h3 className="text-base font-serif font-bold text-[#3E1120]">
              Your Shopping Bag ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-[#7A5B64] hover:text-[#2D0C15] hover:bg-[#F2E5DC] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Insured Shipping Progress */}
        <div className="bg-[#FAF4F0] px-5 py-2.5 border-b border-[#F0DDD2] text-xs flex items-center justify-between">
          <span className="text-[#6B4B53] flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
            Free 100% Insured Doorstep Delivery
          </span>
          <span className="font-bold text-[#2D7A4D]">Unlocked</span>
        </div>

        {/* Cart Item List */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-[#FAF3EF] text-[#B76E79] flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-8 h-8 opacity-60" />
              </div>
              <h4 className="text-base font-bold text-[#3E1120]">Your bag is empty</h4>
              <p className="text-xs text-[#8C6B75] mt-1 max-w-xs mx-auto">
                Explore our curated ready-made fine jewellery collections or bespoke designs.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('shop');
                }}
                className="mt-5 px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
              >
                Explore Jewellery Vault
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white border border-[#EADBCE] flex gap-3.5 relative shadow-xs"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-xl object-cover border border-[#ECD9CE] shrink-0"
                />

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-[#3E1120] leading-snug line-clamp-1">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#B07B88] hover:text-[#B91C1C] p-1 transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-[#7A5B64] mt-0.5">
                      {item.product.material}
                    </p>

                    {item.selectedSize && (
                      <span className="inline-block text-[10px] font-semibold text-[#8C6B75] bg-[#FAF3EF] px-2 py-0.5 rounded-md mt-1">
                        {item.selectedSize}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F5E6DD]">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-[#E0CFBF] rounded-lg bg-[#FAF5F0] overflow-hidden">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="p-1 hover:bg-[#F2E5DC] text-[#4A1525] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-[#3E1120]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="p-1 hover:bg-[#F2E5DC] text-[#4A1525] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-extrabold text-[#5C1D2E]">
                        ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#F2E5DC] bg-[#FCF8F5] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#66454E]">
                <span>Subtotal</span>
                <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#66454E]">
                <span>Applicable GST (3%)</span>
                <span>₹{cartTaxes.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#2D7A4D] font-semibold">
                <span>Insured Doorstep Transit</span>
                <span>FREE</span>
              </div>
              <div className="pt-2 border-t border-[#ECD9CE] flex justify-between text-sm font-extrabold text-[#3E1120]">
                <span>Estimated Total</span>
                <span className="text-[#5C1D2E] text-base">₹{cartGrandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                navigateTo('checkout');
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-xs font-bold shadow-lg shadow-[#5C1D2E]/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 text-[#E6C280]" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
