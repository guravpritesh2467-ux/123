import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, 
  Briefcase, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  DollarSign, 
  Star, 
  Calendar, 
  Package, 
  Plus, 
  Sparkles, 
  ChevronRight, 
  Check, 
  X,
  FileText,
  Sliders
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PartnerPortal: React.FC = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    bookings, 
    updateBookingStatus, 
    orders, 
    updateOrderStatus, 
    customRequests, 
    updateCustomRequestStatus,
    showToast,
    navigateTo 
  } = useApp();

  const [partnerTab, setPartnerTab] = useState<'overview' | 'bookings' | 'orders' | 'custom' | 'apply'>('overview');

  // Application form state
  const [partnerName, setPartnerName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [category, setCategory] = useState<'makeup' | 'jewellery'>('makeup');
  const [city, setCity] = useState('Mumbai');
  const [experience, setExperience] = useState('6');
  const [portfolioLink, setPortfolioLink] = useState('instagram.com/atelier_lux');
  const [isApplied, setIsApplied] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplied(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    showToast('Application Submitted', 'Our curator committee will review your portfolio within 24 hours.', 'success');
  };

  const totalBookingRevenue = bookings.reduce((sum, b) => sum + (b.finalPrice || b.total || b.price || 0), 0);
  const totalOrderRevenue = orders.reduce((sum, o) => sum + o.grandTotal, 0);
  const totalPartnerEarnings = Math.round((totalBookingRevenue + totalOrderRevenue) * 0.85); // 85% payout

  return (
    <div className="bg-[#FAF6F2] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Portal Header & Role Switcher */}
        <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 mb-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-0.5 rounded-full bg-[#5C1D2E] text-white text-[10px] font-bold uppercase tracking-wider">
                {currentRole === 'admin' ? 'Super Admin Mode' : 'Verified Partner Portal'}
              </span>
              <span className="text-xs text-[#2D7A4D] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Active & Verified
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#3E1120]">
              {currentRole === 'admin' ? 'Adornify Marketplace Administration' : 'Artisan & Artist Control Center'}
            </h1>
            <p className="text-xs text-[#7A5B64] mt-0.5">
              Real-time booking dispatch, jewellery orders fulfillment, and 3D CAD bespoke queue.
            </p>
          </div>

          {/* Role Switching Control */}
          <div className="flex items-center gap-2 bg-[#FAF5F0] p-1.5 rounded-2xl border border-[#EADBCE]">
            <button
              onClick={() => {
                setCurrentRole('customer');
                navigateTo('home');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentRole === 'customer'
                  ? 'bg-[#5C1D2E] text-white shadow-xs'
                  : 'text-[#5C454D] hover:bg-white'
              }`}
            >
              Customer View
            </button>
            <button
              onClick={() => setCurrentRole('partner')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentRole === 'partner'
                  ? 'bg-[#5C1D2E] text-white shadow-xs'
                  : 'text-[#5C454D] hover:bg-white'
              }`}
            >
              Partner View
            </button>
            <button
              onClick={() => setCurrentRole('admin')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentRole === 'admin'
                  ? 'bg-[#5C1D2E] text-white shadow-xs'
                  : 'text-[#5C454D] hover:bg-white'
              }`}
            >
              Super Admin
            </button>
          </div>
        </div>

        {/* Navigation Tabs for Partner */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl border border-[#EADBCE] shadow-xs">
          {[
            { id: 'overview', label: 'Performance Overview', icon: TrendingUp },
            { id: 'bookings', label: `Service Bookings (${bookings.length})`, icon: Calendar },
            { id: 'orders', label: `Jewellery Orders (${orders.length})`, icon: Package },
            { id: 'custom', label: `Bespoke CAD Queue (${customRequests.length})`, icon: Sliders },
            { id: 'apply', label: 'Become a Partner Application', icon: Briefcase },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setPartnerTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  partnerTab === tab.id
                    ? 'bg-[#5C1D2E] text-white shadow-sm'
                    : 'text-[#5C454D] hover:bg-[#FAF3EF]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW METRICS */}
        {partnerTab === 'overview' && (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B75]">
                    Total Partner Payouts
                  </span>
                  <div className="p-2 rounded-xl bg-[#EBF7EE] text-[#1E7E34]">
                    <DollarSign className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-serif font-bold text-[#3E1120]">
                  ₹{totalPartnerEarnings.toLocaleString('en-IN')}
                </div>
                <span className="text-[11px] text-[#2D7A4D] font-bold mt-1 block">
                  +18.4% this month
                </span>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B75]">
                    Scheduled Bookings
                  </span>
                  <div className="p-2 rounded-xl bg-[#FCE8EB] text-[#5C1D2E]">
                    <Calendar className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-serif font-bold text-[#3E1120]">
                  {bookings.length}
                </div>
                <span className="text-[11px] text-[#7A5B64] font-medium mt-1 block">
                  {bookings.filter(b => b.status === 'confirmed').length} upcoming today
                </span>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B75]">
                    Orders in Vault Transit
                  </span>
                  <div className="p-2 rounded-xl bg-[#FAF3EF] text-[#C59B27]">
                    <Package className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-2xl font-serif font-bold text-[#3E1120]">
                  {orders.length}
                </div>
                <span className="text-[11px] text-[#2D7A4D] font-bold mt-1 block">
                  100% Insured Valuables
                </span>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6B75]">
                    Quality Score
                  </span>
                  <div className="p-2 rounded-xl bg-[#FEF3D6] text-[#856404]">
                    <Star className="w-4 h-4 fill-[#C59B27]" />
                  </div>
                </div>
                <div className="text-2xl font-serif font-bold text-[#3E1120]">
                  4.96 ★
                </div>
                <span className="text-[11px] text-[#7A5B64] font-medium mt-1 block">
                  Based on 340+ customer reviews
                </span>
              </div>
            </div>

            {/* Quick Actions & Recent Queue */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs">
                <h3 className="text-base font-serif font-bold text-[#3E1120] pb-3 border-b border-[#F4E6DE] mb-4">
                  Upcoming Service Appointments
                </h3>
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div key={b.id} className="p-3.5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-[#3E1120]">{b.serviceName}</h4>
                        <p className="text-[11px] text-[#7A5B64]">{b.customerName} • {b.scheduledDate} ({b.timeSlot})</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-[#EBF7EE] text-[#1E7E34]">
                        {b.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs">
                <h3 className="text-base font-serif font-bold text-[#3E1120] pb-3 border-b border-[#F4E6DE] mb-4">
                  Active Jewellery Dispatches
                </h3>
                <div className="space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="p-3.5 rounded-2xl bg-[#FAF5F0] border border-[#ECD9CE] flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-[#3E1120]">Order #{o.id}</h4>
                        <p className="text-[11px] text-[#7A5B64]">{o.shippingAddress.fullName} • Tracking: {o.trackingNumber}</p>
                      </div>
                      <span className="text-xs font-bold text-[#5C1D2E]">
                        ₹{o.grandTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE BOOKINGS */}
        {partnerTab === 'bookings' && (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#F4E6DE]">
              <h2 className="text-xl font-serif font-bold text-[#3E1120]">
                Client Service Booking Management
              </h2>
              <span className="text-xs text-[#7A5B64]">Total: {bookings.length} bookings</span>
            </div>

            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-5 rounded-2xl border border-[#EADBCE] bg-[#FAF5F0] flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#5C1D2E]">#{booking.id}</span>
                      <span className="text-sm font-bold text-[#3E1120]">{booking.serviceName}</span>
                    </div>
                    <p className="text-xs text-[#66454E]">
                      Client: <strong className="text-[#3E1120]">{booking.customerName}</strong> ({booking.customerPhone}) • {booking.customerEmail}
                    </p>
                    <p className="text-xs text-[#7A5B64]">
                      Slot: {booking.scheduledDate} at {booking.timeSlot} • Address: {booking.location.address}, {booking.location.city}
                    </p>
                    <div className="text-[11px] font-mono text-[#5C1D2E] font-bold">
                      Customer Start OTP: {booking.otp}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'in_progress')}
                        className="px-3.5 py-2 bg-[#FAF3EF] border border-[#ECD9CE] text-[#5C1D2E] text-xs font-bold rounded-xl cursor-pointer hover:bg-[#F2E5DC]"
                      >
                        Start Service (OTP Verified)
                      </button>
                    )}
                    {booking.status === 'in_progress' && (
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'completed')}
                        className="px-3.5 py-2 bg-[#1E7E34] text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-[#166527]"
                      >
                        Mark Completed & Settle Payout
                      </button>
                    )}
                    {booking.status === 'completed' && (
                      <span className="px-3 py-1 bg-[#EBF7EE] text-[#1E7E34] text-xs font-bold rounded-full">
                        Completed & Settled
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MANAGE ORDERS */}
        {partnerTab === 'orders' && (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#F4E6DE]">
              <h2 className="text-xl font-serif font-bold text-[#3E1120]">
                Jewellery Vault Dispatch & Hallmarking
              </h2>
              <span className="text-xs text-[#7A5B64]">Total: {orders.length} orders</span>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-5 rounded-2xl border border-[#EADBCE] bg-[#FAF5F0] flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#5C1D2E]">Order #{order.id}</span>
                      <span className="text-xs font-bold text-[#3E1120]">• Tracking: {order.trackingNumber}</span>
                    </div>
                    <p className="text-xs text-[#66454E]">
                      Recipient: <strong className="text-[#3E1120]">{order.shippingAddress.fullName}</strong> ({order.shippingAddress.phone})
                    </p>
                    <p className="text-xs text-[#7A5B64]">
                      Address: {order.shippingAddress.streetAddress}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                    </p>
                    <div className="text-xs font-bold text-[#5C1D2E]">
                      Value: ₹{order.grandTotal.toLocaleString('en-IN')} (Payment: {order.paymentMethod.toUpperCase()})
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={order.status}
                      onChange={(e: any) => updateOrderStatus(order.id, e.target.value)}
                      className="p-2.5 rounded-xl border border-[#E0D0C5] bg-white text-xs font-bold text-[#3E1120] outline-none cursor-pointer"
                    >
                      <option value="processing">Processing & BIS Hallmarking</option>
                      <option value="dispatched">Insured Courier Dispatched</option>
                      <option value="out_for_delivery">Out for Insured Delivery</option>
                      <option value="delivered">Delivered to Customer</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: BESPOKE CAD QUEUE */}
        {partnerTab === 'custom' && (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#F4E6DE]">
              <h2 className="text-xl font-serif font-bold text-[#3E1120]">
                Bespoke 3D CAD Customization Queue
              </h2>
              <span className="text-xs text-[#7A5B64]">Total: {customRequests.length} requests</span>
            </div>

            <div className="space-y-4">
              {customRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-5 rounded-2xl border border-[#EADBCE] bg-[#FAF5F0] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-[#5C1D2E]">Request #{req.id}</span>
                      <h4 className="text-sm font-bold text-[#3E1120]">{req.ideaTitle}</h4>
                    </div>
                    <select
                      value={req.status}
                      onChange={(e: any) => updateCustomRequestStatus(req.id, e.target.value)}
                      className="p-2 rounded-xl border border-[#E0D0C5] bg-white text-xs font-bold text-[#3E1120] outline-none cursor-pointer"
                    >
                      <option value="under_review">Under Artisan Review</option>
                      <option value="cad_rendering">Generating 3D CAD Render</option>
                      <option value="customer_approval">Awaiting Customer Approval</option>
                      <option value="in_production">In Gold Casting & Setting</option>
                      <option value="completed">Completed & Hallmarked</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white p-3 rounded-xl border border-[#ECD9CE]">
                    <div>
                      <span className="text-[#8C6B75] block text-[10px]">Client</span>
                      <strong className="text-[#3E1120]">{req.contactName} ({req.contactPhone})</strong>
                    </div>
                    <div>
                      <span className="text-[#8C6B75] block text-[10px]">Metal</span>
                      <strong className="text-[#3E1120]">{req.preferredMetal}</strong>
                    </div>
                    <div>
                      <span className="text-[#8C6B75] block text-[10px]">Gemstone</span>
                      <strong className="text-[#3E1120]">{req.gemstone}</strong>
                    </div>
                    <div>
                      <span className="text-[#8C6B75] block text-[10px]">Est. Value</span>
                      <strong className="text-[#5C1D2E]">₹{req.estimatedQuote.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ONBOARDING APPLICATION FORM */}
        {partnerTab === 'apply' && (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-10 shadow-xs max-w-3xl mx-auto">
            {isApplied ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-[#FCE8EB] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#C59B27]/40">
                  <Check className="w-8 h-8 text-[#5C1D2E]" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#3E1120] mb-2">
                  Application Under Review
                </h3>
                <p className="text-xs sm:text-sm text-[#66454E] max-w-md mx-auto mb-6">
                  Thank you for applying to partner with Adornify. Our luxury onboarding lead will reach out to schedule an in-person kit and hallmark verification audit.
                </p>
                <button
                  onClick={() => setIsApplied(false)}
                  className="px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Submit Another Partner Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#B76E79] block mb-1">
                    Partner Network
                  </span>
                  <h2 className="text-2xl font-serif font-bold text-[#3E1120]">
                    Become an Adornify Verified Partner
                  </h2>
                  <p className="text-xs text-[#7A5B64] mt-1">
                    Join India's premier luxury beauty and jewellery ecosystem. Access high-ticket bridal bookings and bespoke clients with zero upfront listing fees.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#5C454D] mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shalini Mehra"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C454D] mb-1">Studio / Brand Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shalini Mehra Bridal Atelier"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C454D] mb-1">Primary Discipline</label>
                    <select
                      value={category}
                      onChange={(e: any) => setCategory(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                    >
                      <option value="makeup">Professional Makeup Artist (Bridal & Glam)</option>
                      <option value="jewellery">Jewellery Designer / CAD Atelier / Gold Merchant</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C454D] mb-1">Base Operating City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C454D] mb-1">Years of Professional Experience</label>
                    <input
                      type="number"
                      required
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C454D] mb-1">Portfolio / Instagram Link</label>
                    <input
                      type="text"
                      required
                      value={portfolioLink}
                      onChange={(e) => setPortfolioLink(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                    />
                  </div>
                </div>

                <div className="p-4 bg-[#FAF5F0] rounded-2xl border border-[#ECD9CE] text-xs text-[#66454E] space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#3E1120]">
                    <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
                    <span>Adornify Quality Assurance Guarantee</span>
                  </div>
                  <p>
                    All artists must present a verified luxury kit (MAC, Huda, Charlotte Tilbury, etc.). Jewellery partners must provide BIS Hallmark assay certification & GST registration.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Submit Application for Curation
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
