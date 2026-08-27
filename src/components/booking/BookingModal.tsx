import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ServiceItem, PartnerProfessional } from '../../types';
import { SERVICES, PROFESSIONALS, CITIES } from '../../data/mockData';
import { 
  X, 
  Check, 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  LocateFixed, 
  CheckCircle2, 
  Tag, 
  Receipt,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';

export const BookingModal: React.FC = () => {
  const { 
    isBookingModalOpen, 
    closeBookingFlow, 
    preSelectedService, 
    preSelectedPartner,
    selectedCity,
    user,
    createBooking,
    navigateTo
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES[0]);
  const [serviceTypeFilter, setServiceTypeFilter] = useState<'all' | 'makeup' | 'jewellery'>('all');
  
  // Location
  const [locationType, setLocationType] = useState<'home' | 'studio'>('home');
  const [city, setCity] = useState(selectedCity);
  const [address, setAddress] = useState(user.addresses[0]?.street || 'Flat 902, Bayview Residences, Carter Road');
  const [pincode, setPincode] = useState(user.addresses[0]?.pincode || '400050');
  const [landmark, setLandmark] = useState('Near Joggers Park');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  // Date & Time
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-30');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:00 AM');

  // Professional / Partner
  const [selectedPartner, setSelectedPartner] = useState<PartnerProfessional>(PROFESSIONALS[0]);

  // Add-ons & Promo
  const [selectedAddOns, setSelectedAddOns] = useState<Array<{ name: string; price: number }>>([]);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(500);
  const [isPromoApplied, setIsPromoApplied] = useState(true);
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  // Sync pre-selected values
  useEffect(() => {
    if (preSelectedService) {
      setSelectedService(preSelectedService);
    }
    if (preSelectedPartner) {
      setSelectedPartner(preSelectedPartner);
    }
  }, [preSelectedService, preSelectedPartner]);

  if (!isBookingModalOpen) return null;

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleDetectLocation = () => {
    setIsDetectingLocation(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setTimeout(() => {
            setAddress(`GPS Lat: ${position.coords.latitude.toFixed(4)}, Long: ${position.coords.longitude.toFixed(4)} (Carter Road, Bandra)`);
            setCity('Mumbai');
            setPincode('400050');
            setIsDetectingLocation(false);
          }, 800);
        },
        () => {
          // Fallback if denied
          setAddress('Flat 902, Bayview Residences, Carter Road, Bandra West');
          setIsDetectingLocation(false);
        }
      );
    } else {
      setIsDetectingLocation(false);
    }
  };

  const toggleAddOn = (addon: { name: string; price: number }) => {
    if (selectedAddOns.some((a) => a.name === addon.name)) {
      setSelectedAddOns(selectedAddOns.filter((a) => a.name !== addon.name));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ADORNFIRST' || promoCode.trim().toUpperCase() === 'GLOW20') {
      setIsPromoApplied(true);
      setPromoDiscount(1000);
    } else {
      setIsPromoApplied(true);
      setPromoDiscount(500);
    }
  };

  const basePrice = selectedService.startingPrice;
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const subtotal = basePrice + addOnsTotal;
  const taxes = Math.round((subtotal - promoDiscount) * 0.18);
  const grandTotal = Math.max(0, subtotal - promoDiscount + taxes);

  const handleConfirmBooking = () => {
    const newBooking = createBooking({
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      serviceType: selectedService.type,
      serviceImage: selectedService.image,
      partnerId: selectedPartner.id,
      partnerName: selectedPartner.name,
      partnerAvatar: selectedPartner.avatar,
      partnerRole: selectedPartner.role,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      location: {
        type: locationType,
        address,
        city,
        pincode,
        landmark
      },
      clientName: user.name,
      clientPhone: user.phone,
      clientEmail: user.email,
      status: 'upcoming',
      price: subtotal,
      taxes,
      discount: promoDiscount,
      total: grandTotal,
      addOns: selectedAddOns
    });

    setConfirmedBookingId(newBooking.id);

    // Trigger celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Filtered Services for step 1
  const filteredServices = SERVICES.filter((s) => {
    if (serviceTypeFilter === 'all') return true;
    return s.type === serviceTypeFilter;
  });

  // Partner available dates
  const availableDates = [
    { label: 'Today', date: '2026-08-24', day: 'Mon' },
    { label: 'Tomorrow', date: '2026-08-25', day: 'Tue' },
    { label: 'Wed', date: '2026-08-26', day: '26 Aug' },
    { label: 'Thu', date: '2026-08-27', day: '27 Aug' },
    { label: 'Fri', date: '2026-08-28', day: '28 Aug' },
    { label: 'Sat', date: '2026-08-29', day: '29 Aug' },
    { label: 'Sun', date: '2026-08-30', day: '30 Aug' }
  ];

  const timeSlots = [
    { slot: '07:30 AM', period: 'Morning' },
    { slot: '09:00 AM', period: 'Morning' },
    { slot: '11:00 AM', period: 'Morning' },
    { slot: '01:30 PM', period: 'Afternoon' },
    { slot: '03:30 PM', period: 'Afternoon' },
    { slot: '05:30 PM', period: 'Evening' },
    { slot: '07:00 PM', period: 'Evening' }
  ];

  const availableAddons = [
    { name: 'Luxury Mink Eyelash Upgrade', price: 800 },
    { name: 'Pre-Event Hydrating Eye Mask & Lymphatic Massage', price: 1200 },
    { name: 'Saree / Lehenga Draping for 1 Additional Person', price: 1500 },
    { name: 'Jewellery Steam Cleaning & Shine Polish Kit', price: 950 }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-[#FFFDFB] w-full max-w-3xl rounded-3xl shadow-2xl border border-[#F2E3DA] overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="p-5 sm:px-8 border-b border-[#F4E6DE] flex items-center justify-between bg-[#FCF8F5]">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#B76E79]">
              Instant Service Booking
            </span>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-[#3E1120]">
              {confirmedBookingId ? 'Appointment Confirmed' : `Step ${step} of 5 — ${
                step === 1 ? 'Select Service' :
                step === 2 ? 'Select Location' :
                step === 3 ? 'Choose Date & Time' :
                step === 4 ? 'Select Professional' : 'Review & Confirm'
              }`}
            </h3>
          </div>

          <button
            onClick={closeBookingFlow}
            className="p-2 text-[#7A5B64] hover:text-[#2D0C15] hover:bg-[#F2E5DC] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {!confirmedBookingId && (
          <div className="w-full bg-[#F4E6DE] h-1.5 flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`flex-1 transition-all duration-300 ${
                  i <= step ? 'bg-[#5C1D2E]' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        )}

        {/* Modal Body */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1">
          {confirmedBookingId ? (
            /* Confirmation Screen */
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-[#FCE8EB] text-[#5C1D2E] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#C59B27]/40 shadow-inner">
                <CheckCircle2 className="w-10 h-10 text-[#C59B27]" />
              </div>

              <span className="inline-block px-3 py-1 bg-[#F5E8E0] text-[#7A1E34] text-xs font-bold rounded-full mb-2">
                Booking ID: #{confirmedBookingId}
              </span>

              <h2 className="text-2xl font-serif font-bold text-[#3E1120] mb-2">
                Your Appointment is Confirmed!
              </h2>

              <p className="text-xs sm:text-sm text-[#66454E] max-w-md mx-auto mb-6">
                {selectedPartner.name} has accepted your booking for{' '}
                <span className="font-semibold text-[#3E1120]">{selectedService.name}</span> on{' '}
                <span className="font-semibold text-[#3E1120]">{selectedDate}</span> at{' '}
                <span className="font-semibold text-[#3E1120]">{selectedTimeSlot}</span>.
              </p>

              {/* Pass Card */}
              <div className="bg-[#FAF4F0] border border-[#ECD9CE] rounded-2xl p-4 sm:p-6 max-w-md mx-auto text-left mb-6 shadow-xs">
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#ECD9CE]">
                  <img
                    src={selectedPartner.avatar}
                    alt={selectedPartner.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#C59B27]"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#3E1120]">{selectedPartner.name}</h4>
                    <p className="text-xs text-[#7A5B64]">{selectedPartner.role}</p>
                    <div className="flex items-center gap-1 text-[11px] text-[#C59B27] font-bold mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-[#C59B27]" />
                      <span>{selectedPartner.rating} Rating ({selectedPartner.bookingsCount}+ completed)</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 py-4 text-xs">
                  <div>
                    <span className="text-[#8C6B75] block">Location:</span>
                    <span className="font-semibold text-[#3E1120]">{locationType === 'home' ? 'Doorstep Service' : 'Partner Studio'}</span>
                  </div>
                  <div>
                    <span className="text-[#8C6B75] block">City:</span>
                    <span className="font-semibold text-[#3E1120]">{city}</span>
                  </div>
                  <div>
                    <span className="text-[#8C6B75] block">Total Amount:</span>
                    <span className="font-bold text-[#5C1D2E]">₹{grandTotal.toLocaleString('en-IN')} (Paid)</span>
                  </div>
                  <div>
                    <span className="text-[#8C6B75] block">Sanitization:</span>
                    <span className="font-semibold text-[#2D7A4D]">100% Medical Grade</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECD9CE] text-[11px] text-[#7A5B64] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C59B27]" />
                  <span>Free cancellation or reschedule up to 24 hours prior to appointment.</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    closeBookingFlow();
                    navigateTo('account');
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
                >
                  View in My Bookings
                </button>
                <button
                  onClick={() => {
                    closeBookingFlow();
                    navigateTo('shop');
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-[#F2E5DC] text-[#4A1525] text-xs font-bold rounded-xl border border-[#E0CFBF] cursor-pointer"
                >
                  Shop Matching Jewellery
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* STEP 1: Select Service */}
              {step === 1 && (
                <div className="space-y-5">
                  {/* Category Pills */}
                  <div className="flex items-center gap-2 pb-2 overflow-x-auto">
                    <button
                      onClick={() => setServiceTypeFilter('all')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                        serviceTypeFilter === 'all'
                          ? 'bg-[#5C1D2E] text-white'
                          : 'bg-[#F2E5DC] text-[#5C454D] hover:bg-[#E8D8CC]'
                      }`}
                    >
                      All Services
                    </button>
                    <button
                      onClick={() => setServiceTypeFilter('makeup')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                        serviceTypeFilter === 'makeup'
                          ? 'bg-[#5C1D2E] text-white'
                          : 'bg-[#F2E5DC] text-[#5C454D] hover:bg-[#E8D8CC]'
                      }`}
                    >
                      Makeup & Hair
                    </button>
                    <button
                      onClick={() => setServiceTypeFilter('jewellery')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 cursor-pointer ${
                        serviceTypeFilter === 'jewellery'
                          ? 'bg-[#5C1D2E] text-white'
                          : 'bg-[#F2E5DC] text-[#5C454D] hover:bg-[#E8D8CC]'
                      }`}
                    >
                      Jewellery Design & Consultation
                    </button>
                  </div>

                  {/* Services Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredServices.map((service) => {
                      const isSelected = selectedService.id === service.id;
                      return (
                        <div
                          key={service.id}
                          onClick={() => setSelectedService(service)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 ${
                            isSelected
                              ? 'border-[#5C1D2E] bg-[#FDF5F7] ring-2 ring-[#5C1D2E]/20 shadow-md'
                              : 'border-[#F0DDD2] bg-white hover:border-[#D4AF37]'
                          }`}
                        >
                          <img
                            src={service.image}
                            alt={service.name}
                            className="w-20 h-20 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-1">
                                <h4 className="text-sm font-bold text-[#3E1120] truncate">
                                  {service.name}
                                </h4>
                                {isSelected && (
                                  <span className="w-5 h-5 rounded-full bg-[#5C1D2E] text-white flex items-center justify-center shrink-0">
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#7A5B64] line-clamp-2 mt-0.5">
                                {service.shortDescription}
                              </p>
                            </div>

                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F5E6DD] text-xs">
                              <span className="font-bold text-[#5C1D2E]">
                                Starting ₹{service.startingPrice.toLocaleString('en-IN')}
                              </span>
                              <span className="text-[#8C6B75] flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {service.duration}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: Location */}
              {step === 2 && (
                <div className="space-y-6">
                  {/* Service Location Type: Home vs Studio */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setLocationType('home')}
                      className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                        locationType === 'home'
                          ? 'border-[#5C1D2E] bg-[#FDF5F7] text-[#5C1D2E] font-bold shadow-xs'
                          : 'border-[#F0DDD2] bg-white text-[#5C454D]'
                      }`}
                    >
                      <MapPin className="w-5 h-5 mx-auto mb-1 text-[#B76E79]" />
                      <span className="text-sm">At My Home / Hotel</span>
                      <p className="text-[11px] text-[#8C6B75] font-normal mt-0.5">
                        Artist travels to your doorstep with full kit
                      </p>
                    </button>

                    <button
                      onClick={() => setLocationType('studio')}
                      className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                        locationType === 'studio'
                          ? 'border-[#5C1D2E] bg-[#FDF5F7] text-[#5C1D2E] font-bold shadow-xs'
                          : 'border-[#F0DDD2] bg-white text-[#5C454D]'
                      }`}
                    >
                      <Sparkles className="w-5 h-5 mx-auto mb-1 text-[#C59B27]" />
                      <span className="text-sm">At Partner Luxury Studio</span>
                      <p className="text-[11px] text-[#8C6B75] font-normal mt-0.5">
                        Experience the salon / bridal lounge suite
                      </p>
                    </button>
                  </div>

                  {/* Auto-detect button */}
                  <button
                    onClick={handleDetectLocation}
                    disabled={isDetectingLocation}
                    className="w-full py-3 px-4 rounded-xl border border-dashed border-[#B76E79] bg-[#FAF3EF] text-xs font-bold text-[#5C1D2E] flex items-center justify-center gap-2 hover:bg-[#F5E6DD] transition-colors cursor-pointer"
                  >
                    <LocateFixed className={`w-4 h-4 text-[#B76E79] ${isDetectingLocation ? 'animate-spin' : ''}`} />
                    {isDetectingLocation ? 'Detecting Exact Location...' : 'Use Current GPS Location'}
                  </button>

                  {/* Manual Address Form */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                          City
                        </label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] font-medium outline-none focus:border-[#5C1D2E]"
                        >
                          {CITIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                          Pincode
                        </label>
                        <input
                          type="text"
                          value={pincode}
                          onChange={(e) => setPincode(e.target.value)}
                          placeholder="e.g. 400050"
                          className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                        Complete Street Address / Venue / Suite Number
                      </label>
                      <textarea
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House/Flat No., Building Name, Street"
                        className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#5C454D] mb-1">
                        Landmark / Special Directions (Optional)
                      </label>
                      <input
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="e.g. Opposite Joggers Park or Hotel Banquet Hall"
                        className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Select Date & Time */}
              {step === 3 && (
                <div className="space-y-6">
                  {/* Date Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#7A5B64] mb-3 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#B76E79]" />
                      Select Appointment Date
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                      {availableDates.map((item) => {
                        const isSelected = selectedDate === item.date;
                        return (
                          <button
                            key={item.date}
                            onClick={() => setSelectedDate(item.date)}
                            className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#5C1D2E] bg-[#5C1D2E] text-white font-bold shadow-md scale-102'
                                : 'border-[#EADBCE] bg-white text-[#4A3238] hover:border-[#C59B27]'
                            }`}
                          >
                            <span className="text-[10px] block uppercase opacity-80">{item.label}</span>
                            <span className="text-sm font-extrabold block mt-0.5">{item.day}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#7A5B64] mb-3 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#B76E79]" />
                      Available Arrival Slots
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {timeSlots.map((item) => {
                        const isSelected = selectedTimeSlot === item.slot;
                        return (
                          <button
                            key={item.slot}
                            onClick={() => setSelectedTimeSlot(item.slot)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#5C1D2E] bg-[#FDF5F7] ring-1 ring-[#5C1D2E] font-bold text-[#5C1D2E]'
                                : 'border-[#EADBCE] bg-white text-[#4A3238] hover:border-[#B76E79]'
                            }`}
                          >
                            <span className="text-[10px] text-[#8C6B75] uppercase block">{item.period}</span>
                            <span className="text-xs font-bold">{item.slot}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guarantee Note */}
                  <div className="p-3.5 rounded-xl bg-[#FAF3EF] border border-[#ECD9CE] text-xs text-[#66454E] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0" />
                    <span>The artist will arrive 15 minutes before your scheduled slot with an ionized sanitization kit.</span>
                  </div>
                </div>
              )}

              {/* STEP 4: Select Professional / Partner */}
              {step === 4 && (
                <div className="space-y-4">
                  <div className="text-xs text-[#7A5B64] flex items-center justify-between">
                    <span>Verified Directors & Certified Artists in {city}:</span>
                    <span className="font-semibold text-[#5C1D2E]">{PROFESSIONALS.length} Available</span>
                  </div>

                  <div className="space-y-3">
                    {PROFESSIONALS.map((partner) => {
                      const isSelected = selectedPartner.id === partner.id;
                      return (
                        <div
                          key={partner.id}
                          onClick={() => setSelectedPartner(partner)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                            isSelected
                              ? 'border-[#5C1D2E] bg-[#FDF5F7] ring-2 ring-[#5C1D2E]/20 shadow-md'
                              : 'border-[#F0DDD2] bg-white hover:border-[#C59B27]'
                          }`}
                        >
                          <div className="flex items-start gap-3.5">
                            <div className="relative">
                              <img
                                src={partner.avatar}
                                alt={partner.name}
                                className="w-14 h-14 rounded-2xl object-cover border border-[#C59B27]/40"
                              />
                              {partner.verified && (
                                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#5C1D2E] text-white flex items-center justify-center">
                                  <ShieldCheck className="w-3 h-3 text-[#E6C280]" />
                                </span>
                              )}
                            </div>

                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-[#3E1120]">{partner.name}</h4>
                                <span className="px-2 py-0.5 rounded-full bg-[#F5E6DD] text-[#7A1E34] text-[10px] font-bold">
                                  {partner.experienceYears} yrs exp
                                </span>
                              </div>

                              <p className="text-xs text-[#7A5B64] mt-0.5">{partner.role}</p>

                              <div className="flex items-center gap-3 text-xs mt-1.5">
                                <span className="flex items-center gap-1 font-bold text-[#C59B27]">
                                  <Star className="w-3.5 h-3.5 fill-[#C59B27]" />
                                  {partner.rating} ({partner.reviewsCount})
                                </span>
                                <span className="text-[#8C6B75]">•</span>
                                <span className="text-[#8C6B75]">{partner.bookingsCount}+ bookings</span>
                                <span className="text-[#8C6B75]">•</span>
                                <span className="text-[#5C1D2E] font-medium">{partner.distanceKm} km away</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F4E6DE]">
                            <span className="text-xs font-bold text-[#5C1D2E]">
                              Starting ₹{partner.startingPrice.toLocaleString('en-IN')}
                            </span>
                            <div className="mt-1">
                              {isSelected ? (
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#5C1D2E] text-white text-xs font-bold">
                                  <Check className="w-3.5 h-3.5" /> Selected
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#E0D0C5] text-xs font-semibold text-[#5C454D]">
                                  Select
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5: Review & Confirm */}
              {step === 5 && (
                <div className="space-y-6">
                  {/* Summary Card */}
                  <div className="bg-[#FAF4F0] border border-[#ECD9CE] rounded-2xl p-4 sm:p-5">
                    <div className="flex items-center justify-between pb-3 border-b border-[#ECD9CE]">
                      <div className="flex items-center gap-3">
                        <img
                          src={selectedService.image}
                          alt={selectedService.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-[#3E1120]">{selectedService.name}</h4>
                          <span className="text-xs text-[#7A5B64] flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {selectedService.duration}
                          </span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[#5C1D2E]">
                        ₹{selectedService.startingPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-xs">
                      <div>
                        <span className="text-[#8C6B75] block">Artist / Director:</span>
                        <span className="font-semibold text-[#3E1120]">{selectedPartner.name}</span>
                      </div>
                      <div>
                        <span className="text-[#8C6B75] block">Date & Time:</span>
                        <span className="font-semibold text-[#3E1120]">{selectedDate} at {selectedTimeSlot}</span>
                      </div>
                      <div>
                        <span className="text-[#8C6B75] block">Location:</span>
                        <span className="font-semibold text-[#3E1120] truncate">{address}, {city}</span>
                      </div>
                      <div>
                        <span className="text-[#8C6B75] block">Client Details:</span>
                        <span className="font-semibold text-[#3E1120]">{user.name} ({user.phone})</span>
                      </div>
                    </div>
                  </div>

                  {/* Add-on Upgrades */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#7A5B64] mb-3">
                      Recommended Luxury Upgrades
                    </h4>
                    <div className="space-y-2">
                      {availableAddons.map((addon) => {
                        const isAdded = selectedAddOns.some((a) => a.name === addon.name);
                        return (
                          <div
                            key={addon.name}
                            onClick={() => toggleAddOn(addon)}
                            className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-all cursor-pointer ${
                              isAdded
                                ? 'border-[#5C1D2E] bg-[#FDF5F7] text-[#5C1D2E] font-semibold'
                                : 'border-[#EADBCE] bg-white text-[#4A3238] hover:border-[#B76E79]'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                                isAdded ? 'bg-[#5C1D2E] border-[#5C1D2E] text-white' : 'border-[#CBB2A6]'
                              }`}>
                                {isAdded && <Check className="w-3 h-3" />}
                              </span>
                              <span>{addon.name}</span>
                            </div>
                            <span className="font-bold">+ ₹{addon.price}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Promo Code Box */}
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#B76E79] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Enter Promo Code (e.g. ADORNFIRST)"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] uppercase font-bold outline-none focus:border-[#5C1D2E]"
                      />
                    </div>
                    <button
                      onClick={handleApplyPromo}
                      className="px-4 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl hover:bg-[#4A1525] cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>

                  {/* Price Breakdown */}
                  <div className="p-4 rounded-2xl bg-white border border-[#EADBCE] space-y-2 text-xs">
                    <div className="flex justify-between text-[#66454E]">
                      <span>Service Base Price</span>
                      <span>₹{basePrice.toLocaleString('en-IN')}</span>
                    </div>

                    {selectedAddOns.length > 0 && (
                      <div className="flex justify-between text-[#66454E]">
                        <span>Add-on Upgrades ({selectedAddOns.length})</span>
                        <span>+ ₹{addOnsTotal.toLocaleString('en-IN')}</span>
                      </div>
                    )}

                    {isPromoApplied && (
                      <div className="flex justify-between text-[#2D7A4D] font-semibold">
                        <span>Special Welcome Discount</span>
                        <span>- ₹{promoDiscount.toLocaleString('en-IN')}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-[#66454E]">
                      <span>GST (18% Govt. Tax)</span>
                      <span>₹{taxes.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="pt-2 border-t border-[#F0DDD2] flex justify-between text-sm font-bold text-[#3E1120]">
                      <span>Grand Total</span>
                      <span className="text-[#5C1D2E] text-base">₹{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        {!confirmedBookingId && (
          <div className="p-4 sm:px-8 border-t border-[#F4E6DE] bg-[#FCF8F5] flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={handleBack}
                className="px-4 py-2.5 rounded-xl border border-[#E0D0C5] text-xs font-bold text-[#5C454D] hover:bg-[#F2E5DC] flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            ) : (
              <div></div>
            )}

            {step < 5 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-[#5C1D2E] hover:bg-[#4A1525] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                Next Step <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleConfirmBooking}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] hover:from-[#4A1525] hover:to-[#5C1D2E] text-white text-xs font-bold flex items-center gap-2 shadow-md cursor-pointer"
              >
                <Receipt className="w-4 h-4 text-[#E6C280]" />
                Confirm & Pay Booking (₹{grandTotal.toLocaleString('en-IN')})
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
};
