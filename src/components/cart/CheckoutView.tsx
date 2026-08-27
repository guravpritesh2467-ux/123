import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Banknote, 
  ArrowLeft, 
  CheckCircle2, 
  Truck, 
  Lock, 
  Tag, 
  Sparkles,
  PackageCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CheckoutView: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    cartTaxes, 
    cartGrandTotal, 
    user, 
    createOrder, 
    navigateTo 
  } = useApp();

  // Contact form
  const [fullName, setFullName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);

  // Address form
  const [streetAddress, setStreetAddress] = useState(user.addresses[0]?.street || 'Flat 902, Bayview Residences, Carter Road');
  const [city, setCity] = useState(user.addresses[0]?.city || 'Mumbai');
  const [state, setState] = useState(user.addresses[0]?.state || 'Maharashtra');
  const [pincode, setPincode] = useState(user.addresses[0]?.pincode || '400050');
  const [landmark, setLandmark] = useState('Near Bandra Promenade');

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('ananya@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 8842');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('892');

  // Promo code
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(2500); // Demo welcome discount
  const [couponApplied, setCouponApplied] = useState(true);

  // Confirmed state
  const [confirmedOrder, setConfirmedOrder] = useState<any | null>(null);

  const finalTaxes = cartTaxes;
  const finalGrandTotal = Math.max(0, cartSubtotal - (couponApplied ? discountAmount : 0) + finalTaxes);

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      setCouponApplied(true);
      setDiscountAmount(3500);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      navigateTo('shop');
      return;
    }

    const newOrder = createOrder({
      items: cart.map((c) => ({
        product: c.product,
        quantity: c.quantity,
        selectedSize: c.selectedSize,
        customNote: c.customNote
      })),
      shippingAddress: {
        fullName,
        phone,
        email,
        streetAddress,
        city,
        state,
        pincode,
        landmark
      },
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      status: 'processing',
      subtotal: cartSubtotal,
      discount: couponApplied ? discountAmount : 0,
      deliveryFee: 0,
      taxes: finalTaxes,
      grandTotal: finalGrandTotal,
      estimatedDelivery: '3 Business Days (Fully Insured Courier)'
    });

    setConfirmedOrder(newOrder);

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-[#FCE8EB] rounded-full flex items-center justify-center mx-auto mb-5 border-2 border-[#C59B27]/40 shadow-inner">
          <CheckCircle2 className="w-12 h-12 text-[#5C1D2E]" />
        </div>

        <span className="inline-block px-3 py-1 bg-[#F5E8E0] text-[#7A1E34] text-xs font-bold rounded-full mb-3">
          Order #{confirmedOrder.id}
        </span>

        <h1 className="text-3xl font-serif font-bold text-[#3E1120] mb-2">
          Thank You For Your Order!
        </h1>

        <p className="text-xs sm:text-sm text-[#66454E] max-w-md mx-auto mb-8">
          Your luxury jewellery order has been confirmed and placed in high-security insured transit preparation.
        </p>

        {/* Order Details Card */}
        <div className="bg-white border border-[#EADBCE] rounded-3xl p-6 text-left shadow-sm max-w-lg mx-auto mb-8 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#F4E6DE]">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Tracking ID</span>
              <span className="text-xs font-mono font-bold text-[#5C1D2E]">{confirmedOrder.trackingNumber}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Estimated Delivery</span>
              <span className="text-xs font-bold text-[#2D7A4D]">3-4 Days (BlueDart Valuables)</span>
            </div>
          </div>

          <div className="space-y-3">
            {confirmedOrder.items.map((item: any, idx: number) => (
              <div key={idx} className="flex items-center gap-3">
                <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#3E1120] truncate">{item.product.name}</h4>
                  <p className="text-[10px] text-[#7A5B64]">Qty: {item.quantity} • {item.selectedSize || 'Standard'}</p>
                </div>
                <span className="text-xs font-bold text-[#5C1D2E]">
                  ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#F4E6DE] text-xs flex justify-between font-bold text-[#3E1120]">
            <span>Total Paid (Govt. GST Included)</span>
            <span className="text-[#5C1D2E] text-sm">₹{confirmedOrder.grandTotal.toLocaleString('en-IN')}</span>
          </div>

          <div className="p-3 bg-[#FAF5F0] rounded-xl text-[11px] text-[#66454E] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0" />
            <span>Includes 100% BIS Hallmark authenticity certificate and tamper-proof security box.</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigateTo('account')}
            className="w-full sm:w-auto px-8 py-3 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
          >
            Track in My Orders
          </button>
          <button
            onClick={() => navigateTo('shop')}
            className="w-full sm:w-auto px-8 py-3 bg-[#F2E5DC] text-[#4A1525] text-xs font-bold rounded-xl border border-[#E0CFBF] cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back to shop */}
      <button
        onClick={() => navigateTo('shop')}
        className="inline-flex items-center gap-2 text-xs font-bold text-[#5C454D] hover:text-[#5C1D2E] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Boutique
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Checkout Forms */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          {/* Step 1: Contact Details */}
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-[#F4E6DE] mb-4">
              <span className="w-6 h-6 rounded-full bg-[#5C1D2E] text-white text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h3 className="text-base font-serif font-bold text-[#3E1120]">
                Contact Information
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                  Phone Number (For Delivery OTP)
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                  Email (For Tax Invoice & IGI Cert)
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Delivery Address */}
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-[#F4E6DE] mb-4">
              <span className="w-6 h-6 rounded-full bg-[#5C1D2E] text-white text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h3 className="text-base font-serif font-bold text-[#3E1120]">
                Insured Delivery Address
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                  House / Apartment / Street Address
                </label>
                <textarea
                  rows={2}
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#5C454D] mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C454D] mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5C454D] mb-1">Pincode</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                  Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Payment Options */}
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs">
            <div className="flex items-center gap-2 pb-4 border-b border-[#F4E6DE] mb-4">
              <span className="w-6 h-6 rounded-full bg-[#5C1D2E] text-white text-xs font-bold flex items-center justify-center">
                3
              </span>
              <h3 className="text-base font-serif font-bold text-[#3E1120]">
                Payment Method
              </h3>
            </div>

            <div className="space-y-3">
              {/* UPI Option */}
              <label
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-[#5C1D2E] bg-[#FDF5F7] ring-1 ring-[#5C1D2E]'
                    : 'border-[#EADBCE] bg-[#FFFDFB]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-[#B76E79]" />
                  <div>
                    <span className="text-xs font-bold text-[#3E1120] block">Instant UPI (GPay, PhonePe, Paytm, QR)</span>
                    <span className="text-[10px] text-[#7A5B64]">Zero transaction charges • Instant authorization</span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'upi'}
                  onChange={() => setPaymentMethod('upi')}
                  className="accent-[#5C1D2E]"
                />
              </label>

              {paymentMethod === 'upi' && (
                <div className="p-3.5 bg-[#FAF5F0] rounded-xl border border-[#ECD9CE] flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter UPI VPA (e.g. mobile@upi)"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="flex-1 p-2.5 rounded-lg border border-[#E0D0C5] bg-white text-xs text-[#3E1120] outline-none"
                  />
                  <button
                    type="button"
                    className="px-4 py-2 bg-[#5C1D2E] text-white text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Verify & Pay
                  </button>
                </div>
              )}

              {/* Card Option */}
              <label
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'border-[#5C1D2E] bg-[#FDF5F7] ring-1 ring-[#5C1D2E]'
                    : 'border-[#EADBCE] bg-[#FFFDFB]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-[#B76E79]" />
                  <div>
                    <span className="text-xs font-bold text-[#3E1120] block">Credit / Debit Card (Visa, MasterCard, Amex)</span>
                    <span className="text-[10px] text-[#7A5B64]">256-Bit SSL Encrypted & 3D Secure</span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="accent-[#5C1D2E]"
                />
              </label>

              {paymentMethod === 'card' && (
                <div className="p-4 bg-[#FAF5F0] rounded-xl border border-[#ECD9CE] space-y-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#5C454D] mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-[#E0D0C5] bg-white text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5C454D] mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-[#E0D0C5] bg-white text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#5C454D] mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        maxLength={4}
                        className="w-full p-2.5 rounded-lg border border-[#E0D0C5] bg-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Net Banking */}
              <label
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'netbanking'
                    ? 'border-[#5C1D2E] bg-[#FDF5F7] ring-1 ring-[#5C1D2E]'
                    : 'border-[#EADBCE] bg-[#FFFDFB]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-[#B76E79]" />
                  <div>
                    <span className="text-xs font-bold text-[#3E1120] block">Net Banking</span>
                    <span className="text-[10px] text-[#7A5B64]">HDFC, ICICI, SBI, Axis, Kotak & 40+ Banks</span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'netbanking'}
                  onChange={() => setPaymentMethod('netbanking')}
                  className="accent-[#5C1D2E]"
                />
              </label>

              {/* COD / Pay on Delivery */}
              <label
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-[#5C1D2E] bg-[#FDF5F7] ring-1 ring-[#5C1D2E]'
                    : 'border-[#EADBCE] bg-[#FFFDFB]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Banknote className="w-5 h-5 text-[#B76E79]" />
                  <div>
                    <span className="text-xs font-bold text-[#3E1120] block">Pay On Insured Delivery (OTP Verified)</span>
                    <span className="text-[10px] text-[#7A5B64]">Inspect seal & certificate before paying</span>
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="accent-[#5C1D2E]"
                />
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-sm font-bold shadow-xl shadow-[#5C1D2E]/25 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01]"
          >
            <Lock className="w-4 h-4 text-[#E6C280]" />
            <span>Place Order • ₹{finalGrandTotal.toLocaleString('en-IN')}</span>
          </button>
        </form>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs sticky top-28">
            <h3 className="text-base font-serif font-bold text-[#3E1120] pb-3 border-b border-[#F4E6DE] mb-4">
              Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} Items)
            </h3>

            {/* Cart item preview */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 mb-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-xs">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#ECD9CE]"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#3E1120] truncate">{item.product.name}</h4>
                    <p className="text-[11px] text-[#7A5B64]">Qty: {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''}</p>
                  </div>
                  <span className="font-bold text-[#5C1D2E]">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Code Input */}
            <div className="pt-3 border-t border-[#F4E6DE] mb-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Coupon code (e.g. LUXE2500)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 p-2.5 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] uppercase font-bold outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <span className="text-[10px] font-bold text-[#2D7A4D] mt-1.5 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#C59B27]" />
                  Welcome voucher applied (Saved ₹{discountAmount.toLocaleString('en-IN')})
                </span>
              )}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs border-t border-[#F4E6DE] pt-3">
              <div className="flex justify-between text-[#66454E]">
                <span>Subtotal</span>
                <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
              </div>

              {couponApplied && (
                <div className="flex justify-between text-[#2D7A4D] font-semibold">
                  <span>Special Festive Discount</span>
                  <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex justify-between text-[#66454E]">
                <span>Applicable GST (3%)</span>
                <span>₹{finalTaxes.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-[#2D7A4D] font-semibold">
                <span>Insured Doorstep Transit</span>
                <span>FREE</span>
              </div>

              <div className="pt-3 border-t border-[#ECD9CE] flex justify-between text-base font-serif font-bold text-[#3E1120]">
                <span>Grand Total</span>
                <span className="text-[#5C1D2E]">₹{finalGrandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Security Badges */}
            <div className="mt-6 pt-4 border-t border-[#F4E6DE] space-y-2 text-[11px] text-[#7A5B64]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>100% BIS Hallmarked Pure Gold & Certified Diamonds</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>Tamper-proof sealed box with GPS courier tracking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
