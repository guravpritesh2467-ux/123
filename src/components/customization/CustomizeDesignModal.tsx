import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { DesignShowcase } from '../../types';
import { 
  X, 
  Sparkles, 
  Check, 
  Upload, 
  ShieldCheck, 
  Sliders, 
  Info, 
  Layers, 
  Send 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';

export const CustomizeDesignModal: React.FC = () => {
  const { 
    isCustomizeModalOpen, 
    closeCustomizeModal, 
    selectedDesignForCustomize, 
    submitCustomDesignRequest,
    user,
    navigateTo 
  } = useApp();

  const [selectedMetal, setSelectedMetal] = useState<string>('18K Rose Gold');
  const [selectedGemstone, setSelectedGemstone] = useState<string>('Solitaire Diamond');
  const [selectedSize, setSelectedSize] = useState<string>('Size 14 (Standard)');
  const [engravingText, setEngravingText] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (selectedDesignForCustomize) {
      if (selectedDesignForCustomize.metalOptions?.length > 0) {
        setSelectedMetal(selectedDesignForCustomize.metalOptions[0]);
      }
      if (selectedDesignForCustomize.gemstoneOptions?.length > 0) {
        setSelectedGemstone(selectedDesignForCustomize.gemstoneOptions[0]);
      }
      setIsSubmitted(false);
      setEngravingText('');
      setNotes('');
      setUploadedFileName('');
    }
  }, [selectedDesignForCustomize]);

  if (!isCustomizeModalOpen || !selectedDesignForCustomize) return null;

  // Dynamic price calculation based on chosen metal & stone
  const basePrice = selectedDesignForCustomize.price;
  let multiplier = 1.0;
  if (selectedMetal.includes('Platinum')) multiplier += 0.20;
  if (selectedMetal.includes('22K')) multiplier += 0.15;
  if (selectedGemstone.includes('Diamond')) multiplier += 0.25;
  if (selectedGemstone.includes('Emerald')) multiplier += 0.18;

  const estimatedQuote = Math.round(basePrice * multiplier);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitCustomDesignRequest({
      designId: selectedDesignForCustomize.id,
      baseDesignName: selectedDesignForCustomize.name,
      baseImage: selectedDesignForCustomize.image,
      ideaTitle: `Customized ${selectedDesignForCustomize.name}`,
      category: selectedDesignForCustomize.category,
      preferredMetal: selectedMetal,
      gemstone: selectedGemstone,
      sizeOrLength: selectedSize,
      budgetRange: `₹${(estimatedQuote * 0.9).toFixed(0)} - ₹${(estimatedQuote * 1.1).toFixed(0)}`,
      engravingText: engravingText || undefined,
      notes: notes || 'Standard custom adjustments requested.',
      contactName: user.name,
      contactPhone: user.phone,
      contactEmail: user.email,
      estimatedQuote,
      assignedDesigner: selectedDesignForCustomize.artisan
    });

    setIsSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const metalPills = selectedDesignForCustomize.metalOptions || [
    '18K Rose Gold',
    '18K Yellow Gold',
    '22K Yellow Gold',
    'Platinum 950',
    '18K White Gold'
  ];

  const stonePills = selectedDesignForCustomize.gemstoneOptions || [
    'Solitaire Diamond',
    'Colombian Emerald',
    'Burmese Ruby',
    'Ceylon Blue Sapphire',
    'Pink Moissanite'
  ];

  const sizeOptions = [
    'Size 10 (Petite)',
    'Size 12',
    'Size 14 (Standard)',
    'Size 16',
    'Size 18 (Grand)',
    '14 Inch Collar',
    '16 Inch Choker',
    '7.0 Inch Bangle'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#FFFDFB] w-full max-w-2xl rounded-3xl shadow-2xl border border-[#F2E3DA] overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="p-5 sm:px-7 border-b border-[#F4E6DE] flex items-center justify-between bg-[#FCF8F5]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#FCE8EB] text-[#5C1D2E]">
              <Sliders className="w-5 h-5 text-[#B76E79]" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#B76E79]">
                Bespoke Studio
              </span>
              <h3 className="text-lg font-serif font-bold text-[#3E1120]">
                Customize: {selectedDesignForCustomize.name}
              </h3>
            </div>
          </div>

          <button
            onClick={closeCustomizeModal}
            className="p-2 text-[#7A5B64] hover:text-[#2D0C15] hover:bg-[#F2E5DC] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-[#FCE8EB] text-[#5C1D2E] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#C59B27]/40 shadow-inner">
                <Sparkles className="w-8 h-8 text-[#C59B27]" />
              </div>

              <h3 className="text-2xl font-serif font-bold text-[#3E1120] mb-2">
                Customization Request Sent!
              </h3>
              <p className="text-xs sm:text-sm text-[#66454E] max-w-md mx-auto mb-6">
                Your bespoke adjustments for <span className="font-bold text-[#3E1120]">{selectedDesignForCustomize.name}</span> have been assigned to <span className="font-semibold text-[#5C1D2E]">{selectedDesignForCustomize.artisan}</span>.
                You will receive a photorealistic 3D CAD render within 48 hours.
              </p>

              <div className="bg-[#FAF4F0] border border-[#ECD9CE] rounded-2xl p-4 max-w-md mx-auto text-left mb-6 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#8C6B75]">Selected Metal:</span>
                  <span className="font-bold text-[#3E1120]">{selectedMetal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C6B75]">Gemstone:</span>
                  <span className="font-bold text-[#3E1120]">{selectedGemstone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C6B75]">Estimated Quote:</span>
                  <span className="font-bold text-[#5C1D2E]">₹{estimatedQuote.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => {
                    closeCustomizeModal();
                    navigateTo('account');
                  }}
                  className="px-6 py-2.5 bg-[#5C1D2E] text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
                >
                  View in My Custom Designs
                </button>
                <button
                  onClick={closeCustomizeModal}
                  className="px-6 py-2.5 bg-[#F2E5DC] text-[#4A1525] text-xs font-bold rounded-xl border border-[#E0CFBF] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Product Reference Card */}
              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#FAF4F0] border border-[#ECD9CE]">
                <img
                  src={selectedDesignForCustomize.image}
                  alt={selectedDesignForCustomize.name}
                  className="w-16 h-16 rounded-xl object-cover border border-[#E2D0C3]"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-[#B76E79] uppercase">
                    Base Design: {selectedDesignForCustomize.category}
                  </span>
                  <h4 className="text-sm font-bold text-[#3E1120] truncate">
                    {selectedDesignForCustomize.name}
                  </h4>
                  <p className="text-xs text-[#7A5B64] truncate">
                    Master Artisan: {selectedDesignForCustomize.artisan}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-[#8C6B75] block">Base Price</span>
                  <span className="text-xs font-bold text-[#3E1120]">
                    ₹{selectedDesignForCustomize.price.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* 1. Metal Options */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-2.5 flex items-center justify-between">
                  <span>1. Choose Metal Color & Purity</span>
                  <span className="text-[11px] text-[#B76E79] font-semibold">{selectedMetal}</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {metalPills.map((metal) => {
                    const isSelected = selectedMetal === metal;
                    return (
                      <button
                        type="button"
                        key={metal}
                        onClick={() => setSelectedMetal(metal)}
                        className={`p-2.5 rounded-xl text-xs font-semibold border transition-all text-left flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'border-[#5C1D2E] bg-[#FDF5F7] text-[#5C1D2E] ring-1 ring-[#5C1D2E]'
                            : 'border-[#EADBCE] bg-white text-[#4A3238] hover:border-[#C59B27]'
                        }`}
                      >
                        <span className="truncate">{metal}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#5C1D2E] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Gemstone Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-2.5 flex items-center justify-between">
                  <span>2. Center Gemstone / Diamond</span>
                  <span className="text-[11px] text-[#B76E79] font-semibold">{selectedGemstone}</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {stonePills.map((stone) => {
                    const isSelected = selectedGemstone === stone;
                    return (
                      <button
                        type="button"
                        key={stone}
                        onClick={() => setSelectedGemstone(stone)}
                        className={`p-2.5 rounded-xl text-xs font-semibold border transition-all text-left flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'border-[#5C1D2E] bg-[#FDF5F7] text-[#5C1D2E] ring-1 ring-[#5C1D2E]'
                            : 'border-[#EADBCE] bg-white text-[#4A3238] hover:border-[#C59B27]'
                        }`}
                      >
                        <span className="truncate">{stone}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#5C1D2E] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Sizing & Custom Engraving */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-1.5">
                    3. Desired Size / Length
                  </label>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-[#E0D0C5] bg-white text-xs font-medium text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                  >
                    {sizeOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-1.5">
                    4. Custom Laser Engraving (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. A & V • Forever 2026"
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    maxLength={25}
                    className="w-full p-2.5 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                  />
                </div>
              </div>

              {/* 5. Upload Inspiration Reference */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-1.5">
                  5. Upload Inspiration Photo / Sketch (Optional)
                </label>
                <div className="relative border-2 border-dashed border-[#ECD0C3] rounded-2xl p-4 text-center hover:bg-[#FAF5F0] transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <Upload className="w-5 h-5 mx-auto text-[#B76E79] mb-1.5" />
                  <p className="text-xs font-semibold text-[#5C1D2E]">
                    {uploadedFileName ? `Attached: ${uploadedFileName}` : 'Drag & drop image or click to browse'}
                  </p>
                  <p className="text-[10px] text-[#8C6B75] mt-0.5">
                    PNG, JPG, HEIC up to 10MB
                  </p>
                </div>
              </div>

              {/* 6. Notes to Jeweller */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#5C454D] mb-1.5">
                  6. Special Modifications & Design Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe desired prong styles, filigree details, shank thickness, or milestone date requirements..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#E0D0C5] bg-white text-xs text-[#3E1120] outline-none focus:border-[#5C1D2E]"
                />
              </div>

              {/* Estimated Quote & CTA */}
              <div className="p-4 rounded-2xl bg-[#FCF7F3] border border-[#ECD8CC] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#8C6B75] block">
                    Estimated Production Quote (Subject to final 3D CAD weight)
                  </span>
                  <div className="text-xl font-serif font-bold text-[#5C1D2E]">
                    ₹{estimatedQuote.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-sans font-normal text-[#7A5B64]">(Includes 3D CAD & BIS Hallmark)</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#5C1D2E] to-[#7A1E34] text-white text-xs font-bold shadow-md hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5 text-[#E6C280]" />
                  Request Customization
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
