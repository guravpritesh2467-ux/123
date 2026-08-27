import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PRODUCTS, SERVICES } from '../../data/mockData';
import { ProductCard } from '../products/ProductCard';
import { 
  Calendar, 
  Package, 
  Sparkles, 
  Heart, 
  User, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Sliders, 
  ShoppingBag, 
  ChevronRight,
  AlertCircle
} from 'lucide-react';

export const AccountDashboard: React.FC = () => {
  const { 
    user, 
    bookings, 
    orders, 
    customRequests, 
    wishlist, 
    cancelBooking, 
    navigateTo, 
    addToCart,
    openBookingFlow 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'bookings' | 'orders' | 'custom' | 'wishlist' | 'profile'>('bookings');

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#FAF6F2] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* User Greeting Bar */}
        <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 mb-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#5C1D2E] text-[#E6C280] font-serif text-2xl font-bold flex items-center justify-center border-2 border-[#C59B27]/40 shadow-sm">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-[#3E1120]">{user.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FCE8EB] text-[#5C1D2E] text-[10px] font-bold uppercase tracking-wider">
                  Adornify Privé Member
                </span>
              </div>
              <p className="text-xs text-[#7A5B64] mt-0.5 flex items-center gap-3 flex-wrap">
                <span>{user.email}</span>
                <span>•</span>
                <span>{user.phone}</span>
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-[#F4E6DE] pt-4 sm:pt-0 sm:pl-6">
            <div className="text-center px-3">
              <span className="text-lg font-serif font-bold text-[#5C1D2E] block">{bookings.length}</span>
              <span className="text-[10px] uppercase font-bold text-[#8C6B75]">Bookings</span>
            </div>
            <div className="text-center px-3">
              <span className="text-lg font-serif font-bold text-[#5C1D2E] block">{orders.length}</span>
              <span className="text-[10px] uppercase font-bold text-[#8C6B75]">Orders</span>
            </div>
            <div className="text-center px-3">
              <span className="text-lg font-serif font-bold text-[#5C1D2E] block">{customRequests.length}</span>
              <span className="text-[10px] uppercase font-bold text-[#8C6B75]">Custom</span>
            </div>
          </div>
        </div>

        {/* Dashboard Layout: Sidebar Nav + Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Navigation Sidebar */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-[#EADBCE] p-4 shadow-xs space-y-1">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full p-3.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                activeTab === 'bookings'
                  ? 'bg-[#5C1D2E] text-white shadow-sm'
                  : 'text-[#4A3238] hover:bg-[#FAF3EF]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4" />
                <span>Service Bookings</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {bookings.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full p-3.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#5C1D2E] text-white shadow-sm'
                  : 'text-[#4A3238] hover:bg-[#FAF3EF]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Package className="w-4 h-4" />
                <span>Jewellery Orders</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {orders.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('custom')}
              className={`w-full p-3.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                activeTab === 'custom'
                  ? 'bg-[#5C1D2E] text-white shadow-sm'
                  : 'text-[#4A3238] hover:bg-[#FAF3EF]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sliders className="w-4 h-4" />
                <span>Custom CAD Designs</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {customRequests.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full p-3.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                activeTab === 'wishlist'
                  ? 'bg-[#5C1D2E] text-white shadow-sm'
                  : 'text-[#4A3238] hover:bg-[#FAF3EF]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4" />
                <span>Saved Wishlist</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-white/20">
                {wishlist.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full p-3.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-[#5C1D2E] text-white shadow-sm'
                  : 'text-[#4A3238] hover:bg-[#FAF3EF]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4" />
                <span>Addresses & Profile</span>
              </div>
            </button>
          </div>

          {/* Main Tab Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* TAB 1: BOOKINGS */}
            {activeTab === 'bookings' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-serif font-bold text-[#3E1120]">Your Scheduled Services</h2>
                  <button
                    onClick={() => openBookingFlow()}
                    className="px-4 py-2 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Book New Service
                  </button>
                </div>

                {bookings.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-[#EADBCE] p-12 text-center">
                    <Calendar className="w-12 h-12 mx-auto text-[#CBB2A6] mb-3 opacity-60" />
                    <h3 className="text-base font-bold text-[#3E1120]">No active bookings</h3>
                    <p className="text-xs text-[#7A5B64] mt-1">Book an at-home makeup session or jewellery design atelier consult.</p>
                    <button
                      onClick={() => openBookingFlow()}
                      className="mt-4 px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Explore Services
                    </button>
                  </div>
                ) : (
                  bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F4E6DE]">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#5C1D2E] uppercase tracking-wider">
                              Booking #{booking.id}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              booking.status === 'confirmed'
                                ? 'bg-[#EBF7EE] text-[#1E7E34]'
                                : booking.status === 'in_progress'
                                ? 'bg-[#FEF3D6] text-[#856404]'
                                : 'bg-[#FBEBEB] text-[#721C24]'
                            }`}>
                              {booking.status.replace('_', ' ')}
                            </span>
                          </div>
                          <h3 className="text-base font-serif font-bold text-[#3E1120] mt-1">
                            {booking.serviceName}
                          </h3>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Grand Total</span>
                          <span className="text-base font-serif font-bold text-[#5C1D2E]">
                            ₹{booking.finalPrice.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Info grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div className="flex items-start gap-2.5">
                          <Calendar className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[#8C6B75] block">Date & Slot</span>
                            <strong className="text-[#3E1120]">{booking.scheduledDate} at {booking.timeSlot}</strong>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <User className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[#8C6B75] block">Assigned Master</span>
                            <strong className="text-[#3E1120]">{booking.professionalName}</strong>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#B76E79] shrink-0 mt-0.5" />
                          <div>
                            <span className="text-[#8C6B75] block">Location</span>
                            <strong className="text-[#3E1120] truncate block">{booking.location.city} ({booking.location.type})</strong>
                          </div>
                        </div>
                      </div>

                      {/* Security OTP & Action */}
                      <div className="pt-3 border-t border-[#F4E6DE] flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#FAF5F0] p-3 rounded-2xl">
                        <div className="flex items-center gap-2 text-xs text-[#5C454D]">
                          <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
                          <span>Service Start OTP: <strong className="font-mono text-sm text-[#5C1D2E] tracking-wider">{booking.otp}</strong> (Share with artist on arrival)</span>
                        </div>

                        {booking.status === 'confirmed' && (
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            className="text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer"
                          >
                            Cancel Booking
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 2: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-serif font-bold text-[#3E1120]">Your Fine Jewellery Orders</h2>
                  <button
                    onClick={() => navigateTo('shop')}
                    className="px-4 py-2 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Shop Jewellery
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-[#EADBCE] p-12 text-center">
                    <Package className="w-12 h-12 mx-auto text-[#CBB2A6] mb-3 opacity-60" />
                    <h3 className="text-base font-bold text-[#3E1120]">No jewellery orders yet</h3>
                    <p className="text-xs text-[#7A5B64] mt-1">Explore our ready-made BIS hallmarked gold & diamond collections.</p>
                    <button
                      onClick={() => navigateTo('shop')}
                      className="mt-4 px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Open Jewellery Vault
                    </button>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F4E6DE]">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#5C1D2E]">Order #{order.id}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#EBF7EE] text-[#1E7E34]">
                              {order.status}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#7A5B64]">
                            Placed on {order.orderDate} • Tracking: <strong className="font-mono text-[#3E1120]">{order.trackingNumber}</strong>
                          </span>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Total Amount</span>
                          <span className="text-base font-serif font-bold text-[#5C1D2E]">
                            ₹{order.grandTotal.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-xs">
                            <img src={item.product.image} alt={item.product.name} className="w-14 h-14 rounded-xl object-cover border border-[#ECD9CE]" />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-[#3E1120]">{item.product.name}</h4>
                              <p className="text-[11px] text-[#7A5B64]">{item.product.material} • Qty: {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''}</p>
                            </div>
                            <span className="font-bold text-[#5C1D2E]">
                              ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Delivery timeline tracker */}
                      <div className="p-4 bg-[#FAF5F0] rounded-2xl border border-[#ECD9CE] text-xs">
                        <span className="text-[10px] uppercase font-bold text-[#8C6B75] block mb-2">
                          Insured Transit Status: {order.estimatedDelivery}
                        </span>
                        <div className="flex items-center justify-between relative">
                          <div className="flex items-center gap-2 text-[#1E7E34] font-bold">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>BIS Hallmarking & Laser Inscription</span>
                          </div>
                          <div className="flex items-center gap-2 text-[#5C1D2E] font-bold">
                            <Truck className="w-4 h-4" />
                            <span>In Transit (BlueDart Valuables)</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: CUSTOM CAD DESIGNS */}
            {activeTab === 'custom' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-serif font-bold text-[#3E1120]">Your Custom Bespoke Requests</h2>
                  <button
                    onClick={() => navigateTo('designs')}
                    className="px-4 py-2 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    New Customization
                  </button>
                </div>

                {customRequests.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-[#EADBCE] p-12 text-center">
                    <Sliders className="w-12 h-12 mx-auto text-[#CBB2A6] mb-3 opacity-60" />
                    <h3 className="text-base font-bold text-[#3E1120]">No custom design requests yet</h3>
                    <p className="text-xs text-[#7A5B64] mt-1">Browse our design gallery to modify stones, metals, and sizes.</p>
                    <button
                      onClick={() => navigateTo('designs')}
                      className="mt-4 px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Browse Inspiration
                    </button>
                  </div>
                ) : (
                  customRequests.map((req) => (
                    <div
                      key={req.id}
                      className="bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-xs space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F4E6DE]">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#5C1D2E]">Request #{req.id}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#FEF3D6] text-[#856404]">
                              {req.status.replace('_', ' ')}
                            </span>
                          </div>
                          <h3 className="text-base font-serif font-bold text-[#3E1120] mt-1">
                            {req.ideaTitle}
                          </h3>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] uppercase font-bold text-[#8C6B75] block">Estimated Quote</span>
                          <span className="text-base font-serif font-bold text-[#5C1D2E]">
                            ₹{req.estimatedQuote.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Custom Specs */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#FAF5F0] p-4 rounded-2xl">
                        <div>
                          <span className="text-[#8C6B75] block text-[10px] uppercase font-bold">Metal</span>
                          <strong className="text-[#3E1120]">{req.preferredMetal}</strong>
                        </div>
                        <div>
                          <span className="text-[#8C6B75] block text-[10px] uppercase font-bold">Gemstone</span>
                          <strong className="text-[#3E1120]">{req.gemstone}</strong>
                        </div>
                        <div>
                          <span className="text-[#8C6B75] block text-[10px] uppercase font-bold">Size / Length</span>
                          <strong className="text-[#3E1120]">{req.sizeOrLength}</strong>
                        </div>
                        <div>
                          <span className="text-[#8C6B75] block text-[10px] uppercase font-bold">Assigned Artisan</span>
                          <strong className="text-[#3E1120]">{req.assignedDesigner}</strong>
                        </div>
                      </div>

                      {req.engravingText && (
                        <p className="text-xs text-[#5C454D]">
                          Engraving: <span className="font-bold text-[#5C1D2E] italic">"{req.engravingText}"</span>
                        </p>
                      )}

                      <div className="p-3 bg-[#FCF7F3] rounded-xl text-xs text-[#7A5B64] flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#C59B27]" />
                        <span>3D CAD team is generating your millimeter-accurate interactive render.</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 4: WISHLIST */}
            {activeTab === 'wishlist' && (
              <div className="space-y-4">
                <h2 className="text-xl font-serif font-bold text-[#3E1120]">Your Saved Wishlist ({wishlist.length})</h2>

                {wishlistedProducts.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-[#EADBCE] p-12 text-center">
                    <Heart className="w-12 h-12 mx-auto text-[#CBB2A6] mb-3 opacity-60" />
                    <h3 className="text-base font-bold text-[#3E1120]">Your wishlist is empty</h3>
                    <p className="text-xs text-[#7A5B64] mt-1">Tap the heart icon on any jewellery piece to save it here.</p>
                    <button
                      onClick={() => navigateTo('shop')}
                      className="mt-4 px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Browse Boutique
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistedProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 5: PROFILE & ADDRESSES */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-8 space-y-6">
                <h2 className="text-xl font-serif font-bold text-[#3E1120] pb-4 border-b border-[#F4E6DE]">
                  Personal Profile & Saved Addresses
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-[#5C454D] mb-1">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user.name}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#5C454D] mb-1">Phone (OTP Verified)</label>
                    <input
                      type="text"
                      defaultValue={user.phone}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs font-medium"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-[#5C454D] mb-1">Email Address</label>
                    <input
                      type="email"
                      defaultValue={user.email}
                      className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-[#FFFDFB] text-xs font-medium"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-[#F4E6DE]">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#3E1120] mb-3">
                    Saved Delivery Addresses
                  </h3>
                  <div className="space-y-3">
                    {user.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="p-4 rounded-2xl border border-[#EADBCE] bg-[#FAF5F0] flex items-start justify-between gap-4"
                      >
                        <div className="text-xs space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#3E1120]">{addr.label}</span>
                            {addr.isDefault && (
                              <span className="px-2 py-0.5 rounded-full bg-[#5C1D2E] text-white text-[10px] font-bold">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-[#66454E]">{addr.street}</p>
                          <p className="text-[#7A5B64]">{addr.city}, {addr.state} - {addr.pincode}</p>
                        </div>
                        <button className="text-xs font-bold text-[#5C1D2E] hover:underline cursor-pointer">
                          Edit
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
