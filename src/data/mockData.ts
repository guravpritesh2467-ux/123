import { 
  ServiceItem, 
  PartnerProfessional, 
  Product, 
  DesignShowcase, 
  Review, 
  UserProfile, 
  Booking, 
  Order 
} from '../types';

export const CITIES = [
  'Mumbai',
  'Delhi NCR',
  'Bengaluru',
  'Hyderabad',
  'Jaipur',
  'Pune',
  'Kolkata',
  'Chennai'
];

export const INITIAL_USER: UserProfile = {
  id: 'usr_001',
  name: 'Ananya Sharma',
  email: 'ananya.sharma@example.com',
  phone: '+91 98201 44521',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  membershipTier: 'Gold Adorn Member',
  rewardPoints: 2450,
  city: 'Mumbai',
  addresses: [
    {
      id: 'addr_1',
      type: 'Home',
      name: 'Ananya Sharma',
      street: 'Flat 902, Bayview Residences, Carter Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      phone: '+91 98201 44521',
      isDefault: true
    },
    {
      id: 'addr_2',
      type: 'Work',
      name: 'Ananya Sharma (Office)',
      street: 'Level 14, Tower 3, One World Center, Lower Parel',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400013',
      phone: '+91 98201 44521',
      isDefault: false
    }
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv_bridal',
    name: 'Royal Bridal Signature Makeup',
    category: 'bridal',
    type: 'makeup',
    shortDescription: 'High-definition bridal couture makeover with luxury skin prep, lashes, and dupatta draping.',
    fullDescription: 'Our signature bridal experience designed for the modern bride. Includes deep hydration lymphatic prep, HD Airbrush long-stay base, custom individual lash styling, 3D contouring, exquisite bridal hair ornamentation, jewellery setting, and traditional saree/lehenga draping.',
    startingPrice: 18500,
    originalPrice: 22000,
    duration: '3.0 - 3.5 hrs',
    rating: 4.96,
    reviewsCount: 342,
    image: 'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80'
    ],
    inclusions: [
      'Pre-service consultation & skin analysis',
      'Luxury skincare prep (Charlotte Tilbury / Dior)',
      'HD Airbrush foundation with 18-hr sweat-proof seal',
      'Customized eye styling & Mink/Silk lashes',
      'Intricate bridal hair styling with fresh floral setting',
      'Dupatta draping & complete jewellery mounting'
    ],
    popular: true,
    featured: true
  },
  {
    id: 'srv_engagement',
    name: 'Engagement & Sagan Glam Look',
    category: 'engagement',
    type: 'makeup',
    shortDescription: 'Luminous soft-glam makeover with glowing dewy finish and modern romantic waves.',
    fullDescription: 'Perfect for engagement ceremonies, sagan, and ring exchanges. Features glass-skin radiance, soft winged or smokey eye definition, customized lip tinting, and romantic textured updos or Hollywood waves.',
    startingPrice: 9500,
    originalPrice: 12000,
    duration: '2.0 - 2.5 hrs',
    rating: 4.92,
    reviewsCount: 218,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      'Radiant glass-skin hydration prep',
      'Dewy HD finish with soft contouring',
      'Shimmer eye design with premium lashes',
      'Romantic textured hair styling',
      'Outfit styling & touch-up kit included'
    ],
    popular: true,
    featured: true
  },
  {
    id: 'srv_party',
    name: 'Celebrity Party & Cocktail Glam',
    category: 'party',
    type: 'makeup',
    shortDescription: 'High-impact editorial cocktail makeup for sangeet, galas, and festive receptions.',
    fullDescription: 'Stand out at cocktail nights, receptions, and gala events with a bold, flawless party transformation. Customized to your outfit palette with waterproof longevity.',
    startingPrice: 5500,
    originalPrice: 7000,
    duration: '1.5 - 2.0 hrs',
    rating: 4.88,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      'Skin priming & tone correction',
      'Full coverage HD base with satin finish',
      'Bold smokey or glitter eye art',
      'Voluminous blow-dry or textured curl styling',
      'Setting spray with 12hr lock'
    ],
    popular: true,
    featured: false
  },
  {
    id: 'srv_reception',
    name: 'Reception & Red Carpet Regal Look',
    category: 'reception',
    type: 'makeup',
    shortDescription: 'Regal, camera-ready bridal reception look with sculpted features and dramatic flair.',
    fullDescription: 'Designed for flash photography and grand reception entrances. Deeply sculpted cheekbones, sultry eyes, velvet matte or metallic lips, and sleek international hair styling.',
    startingPrice: 14000,
    originalPrice: 16500,
    duration: '2.5 - 3.0 hrs',
    rating: 4.95,
    reviewsCount: 164,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      'Flash-photography anti-glare skin prep',
      'Sculpted HD contour and strobe highlighting',
      'Dimensional eye makeup with multi-layer lashes',
      'Sleek bun, modern braid, or vintage waves',
      'Gown/Lehenga draping'
    ],
    popular: false,
    featured: true
  },
  {
    id: 'srv_photoshoot',
    name: 'Editorial & Pre-Wedding Photoshoot',
    category: 'photoshoot',
    type: 'makeup',
    shortDescription: 'Camera-calibrated makeup with on-location assistance and quick outfit transitions.',
    fullDescription: 'Specialized makeup for pre-wedding outdoor shoots, fashion portfolios, and studio sessions with 2 complete look transitions.',
    startingPrice: 12500,
    originalPrice: 15000,
    duration: '4.0 hrs (with touch-ups)',
    rating: 4.91,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      '2 Full look transitions (Day outdoor to Sunset/Night)',
      'Matte zero-flashback studio makeup',
      'Continuous on-set touch-ups for 4 hours',
      'Hair transformation between outfit changes'
    ],
    popular: false,
    featured: false
  },
  {
    id: 'srv_hair',
    name: 'Couture Hair Styling & Floral Draping',
    category: 'hair-styling',
    type: 'makeup',
    shortDescription: 'Artisanal bridal buns, messy bohemian braids, Hollywood waves, and floral setting.',
    fullDescription: 'Specialized hairstyling services using Dyson and ghd tools, extensions placement, padding, and traditional real floral / gajra setting.',
    startingPrice: 4200,
    originalPrice: 5500,
    duration: '1.0 - 1.5 hrs',
    rating: 4.89,
    reviewsCount: 188,
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      'Thermal heat protection and volumizing prep',
      'Bridal bun / Messy braid / Retro waves',
      'Hair accessories & real flower mounting',
      'Hair extension blending'
    ],
    popular: false,
    featured: false
  },
  {
    id: 'srv_consultation',
    name: '1-on-1 Bridal Beauty Master Consultation',
    category: 'makeup-consultation',
    type: 'makeup',
    shortDescription: 'Virtual or in-studio trial discussion, skincare roadmap, and personalized shade matching.',
    fullDescription: 'Sit down with a senior celebrity beauty director to plan your complete wedding week beauty schedule, skincare routine, and outfit-wise makeup mood boards.',
    startingPrice: 1999,
    originalPrice: 3000,
    duration: '45 mins',
    rating: 4.98,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      'Personalized shade & skin undertone analysis',
      'Event-by-event look blueprint & moodboard',
      'Pre-bridal skincare calendar recommendation',
      '50% consultation fee credited against bridal booking'
    ],
    popular: true,
    featured: false
  },
  {
    id: 'srv_custom_jewel',
    name: 'Bespoke Custom Jewellery Design Service',
    category: 'custom-jewellery',
    type: 'jewellery',
    shortDescription: 'Co-create one-of-a-kind gold, diamond & polki jewellery from your inspiration sketches.',
    fullDescription: 'Work directly with certified master gemologists and CAD jewellery designers. We transform your family heirlooms, Pinterest boards, or original concepts into 3D CAD renders, wax prototypes, and certified hallmarked masterpieces.',
    startingPrice: 5000,
    originalPrice: 7500,
    duration: '3D Render in 48 hrs',
    rating: 4.99,
    reviewsCount: 284,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      '1-on-1 CAD Designer & Gemologist session',
      '3D Photorealistic digital renders & 360° video',
      'Certified gold purity & IGI/GIA diamond selection',
      'Complimentary wax prototype for ring sizing',
      'Design fee fully adjusted against gold production cost'
    ],
    popular: true,
    featured: true
  },
  {
    id: 'srv_jewel_consult',
    name: 'Bridal Jewellery Trousseau Consultation',
    category: 'jewellery-consultation',
    type: 'jewellery',
    shortDescription: 'Curate your complete wedding trousseau with heirloom balance, styling, and investment value.',
    fullDescription: 'Expert styling consultation to match your necklines, lehengas, and skin tone with the perfect balance of uncut diamonds, pearls, and pure gold.',
    startingPrice: 2499,
    originalPrice: 3500,
    duration: '60 mins',
    rating: 4.94,
    reviewsCount: 140,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    inclusions: [
      'Outfit neckline & jewellery harmony guide',
      'Gold weight & budget optimization advisory',
      'Pre-screening of vintage & contemporary sets',
      'Direct doorstep viewing of shortlisted pieces'
    ],
    popular: false,
    featured: false
  }
];

export const PROFESSIONALS: PartnerProfessional[] = [
  {
    id: 'pro_1',
    name: 'Meera Rajput',
    role: 'Celebrity & Senior Bridal Makeup Director',
    category: 'makeup',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    rating: 4.98,
    reviewsCount: 280,
    bookingsCount: 450,
    experienceYears: 11,
    startingPrice: 16000,
    distanceKm: 3.2,
    city: 'Mumbai',
    verified: true,
    featured: true,
    badges: ['Adornify Master Artist', 'Vogue Featured', '100% On-Time'],
    specialties: ['Royal Bridal', 'Airbrush HD Base', 'Minimalist Glass Skin', 'Sabyasachi Aesthetic'],
    availableSlots: ['07:30 AM', '11:00 AM', '03:30 PM', '06:00 PM'],
    bio: 'Trained at London College of Fashion and Namrata Soni Academy. Meera specializes in ethereal, luminous bridal looks that enhance natural bone structure without cakey layers.',
    portfolioImages: [
      'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80'
    ],
    languages: ['English', 'Hindi', 'Gujarati']
  },
  {
    id: 'pro_2',
    name: 'Vikram & Aisha Jewellers',
    role: 'Master Gemologist & Bespoke Jewellery Studio',
    category: 'jewellery',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    rating: 4.99,
    reviewsCount: 195,
    bookingsCount: 310,
    experienceYears: 16,
    startingPrice: 5000,
    distanceKm: 4.5,
    city: 'Mumbai',
    verified: true,
    featured: true,
    badges: ['GIA Certified Gemologist', 'BIS Hallmarked Studio', 'Heritage Craftsman'],
    specialties: ['Uncut Polki & Kundan', 'Solitaire Engagement Rings', 'CAD 3D Prototyping', '18K Rose Gold'],
    availableSlots: ['11:00 AM', '02:00 PM', '04:30 PM', '07:00 PM'],
    bio: 'Third-generation fine jeweller and GIA graduate. We handcraft bespoke engagement rings and bridal jewellery with ethically sourced conflict-free diamonds and 100% hallmarked gold.',
    portfolioImages: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80'
    ],
    languages: ['English', 'Hindi', 'Marathi']
  },
  {
    id: 'pro_3',
    name: 'Suhana Kapoor',
    role: 'Editorial & Red Carpet Makeup Artist',
    category: 'makeup',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    rating: 4.93,
    reviewsCount: 310,
    bookingsCount: 520,
    experienceYears: 8,
    startingPrice: 9000,
    distanceKm: 2.8,
    city: 'Mumbai',
    verified: true,
    featured: true,
    badges: ['Top Rated 2025', 'Airbrush Expert', 'Hygiene Certified'],
    specialties: ['Cocktail Glam', 'Engagement Soft Glam', 'Smokey Winged Eyes', 'Dyson Textured Hair'],
    availableSlots: ['09:00 AM', '01:00 PM', '04:00 PM', '06:30 PM'],
    bio: 'Suhana creates effortless glam looks that pop on camera and look flawless in daylight. All luxury kits are sanitized with medical-grade UV sterilizers.',
    portfolioImages: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
    ],
    languages: ['English', 'Hindi', 'Punjabi']
  },
  {
    id: 'pro_4',
    name: 'Rohan Deshmukh',
    role: 'Haute Couture Jewellery Artisan & CAD Specialist',
    category: 'jewellery',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    rating: 4.96,
    reviewsCount: 142,
    bookingsCount: 220,
    experienceYears: 12,
    startingPrice: 4000,
    distanceKm: 5.1,
    city: 'Mumbai',
    verified: true,
    badges: ['Custom Design Pioneer', '3D Wax Modeler'],
    specialties: ['Platinum & Diamond Rings', 'Pendant Transformations', 'Contemporary Temple Jewellery'],
    availableSlots: ['10:30 AM', '01:30 PM', '05:00 PM'],
    bio: 'Known for micro-pavé diamond setting and ultra-lightweight bridal necklace engineering. Rohan provides 3D interactive video renderings before any metal is cast.',
    portfolioImages: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80'
    ],
    languages: ['English', 'Hindi', 'Marathi']
  },
  {
    id: 'pro_5',
    name: 'Pooja Bhatia',
    role: 'Traditional & South Asian Bridal Specialist',
    category: 'makeup',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80',
    rating: 4.91,
    reviewsCount: 165,
    bookingsCount: 290,
    experienceYears: 9,
    startingPrice: 12000,
    distanceKm: 6.0,
    city: 'Delhi NCR',
    verified: true,
    badges: ['Bridal Draping Expert', 'Kanchipuram & Banarasi Stylist'],
    specialties: ['Traditional Bridal', 'Gajra Setting', 'South Indian Muhurtham', 'Matte Long-Wear'],
    availableSlots: ['06:00 AM', '10:00 AM', '02:00 PM', '05:30 PM'],
    bio: 'Pooja is celebrated for timeless cultural bridal transformations, intricate saree folding, and glowing long-lasting bases that resist temple humidity.',
    portfolioImages: [
      'https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=600&q=80'
    ],
    languages: ['English', 'Hindi', 'Tamil']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'The Noor 18K Rose Gold Diamond Choker',
    category: 'necklaces',
    subCategory: 'Chokers',
    price: 148500,
    originalPrice: 175000,
    discountPercent: 15,
    rating: 4.95,
    reviewsCount: 48,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An architectural symphony of warm 18K rose gold and brilliant cut natural diamonds. Handcrafted with an articulated flexible mesh for velvet comfort around the collarbone.',
    material: '18K Rose Gold',
    metalPurity: '18K (750)',
    stoneType: 'Natural VVS-VS EF Diamonds',
    occasion: 'Bridal & Reception',
    style: 'Modern Royal',
    inStock: true,
    isNew: true,
    isBestSeller: true,
    customizable: true,
    weightGrams: 32.4,
    deliveryDays: 3,
    specifications: {
      metalPurity: '18 Karat Rose Gold (Hallmarked)',
      diamondCarat: '3.42 cts Natural Diamonds',
      stoneClarity: 'VVS-VS Clarity, E-F Color',
      certification: 'IGI Certified Diamond Jewellery',
      weight: '32.40 grams gross'
    },
    sizesAvailable: ['14 inch standard', '15 inch adjustable', '16 inch choker']
  },
  {
    id: 'prod_2',
    name: 'Eternal Solitaire Diamond Ring (1.20 ct)',
    category: 'rings',
    subCategory: 'Solitaire Rings',
    price: 185000,
    originalPrice: 210000,
    discountPercent: 12,
    rating: 4.99,
    reviewsCount: 62,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Timeless 6-prong platinum crown holding a certified 1.20-carat round brilliant solitaire diamond. Slender micro-pave shank for optimal light capture and brilliance.',
    material: 'Platinum 950 / 18K White Gold',
    metalPurity: 'Pt 950 / 18K',
    stoneType: 'GIA Certified Solitaire Diamond',
    occasion: 'Engagement & Anniversary',
    style: 'Classic Luxury',
    inStock: true,
    isNew: false,
    isBestSeller: true,
    customizable: true,
    weightGrams: 4.8,
    deliveryDays: 2,
    specifications: {
      metalPurity: 'Platinum 950 (Hallmarked)',
      diamondCarat: '1.20 ct Center Solitaire + 0.28 ct Side Stones',
      stoneClarity: 'VVS1 Clarity, Color D (Colorless)',
      certification: 'GIA & IGI Laser Inscribed Certificate',
      weight: '4.80 grams'
    },
    sizesAvailable: ['Size 10', 'Size 12', 'Size 14', 'Size 16', 'Size 18']
  },
  {
    id: 'prod_3',
    name: 'Jharokha Emerald & Polki Chandbali Earrings',
    category: 'earrings',
    subCategory: 'Chandbalis',
    price: 89000,
    originalPrice: 105000,
    discountPercent: 15,
    rating: 4.92,
    reviewsCount: 39,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Inspired by the regal arches of Jaipur palaces. Uncut syndicated Polki diamonds set in 22K yellow gold with natural Zambian emerald drops and South Sea pearl tulles.',
    material: '22K Yellow Gold & Uncut Polki',
    metalPurity: '22K (916)',
    stoneType: 'Uncut Diamonds, Natural Emeralds & Pearls',
    occasion: 'Festive & Bridal',
    style: 'Heritage Royal',
    inStock: true,
    isNew: true,
    isBestSeller: false,
    customizable: true,
    weightGrams: 28.5,
    deliveryDays: 4,
    specifications: {
      metalPurity: '22 Karat Yellow Gold BIS Hallmarked',
      diamondCarat: '4.15 ct Syndicated Polki',
      stoneClarity: 'Natural Gemstone grade',
      certification: 'Adornify Certified Heritage Seal',
      weight: '28.50 grams'
    }
  },
  {
    id: 'prod_4',
    name: 'Lumière Diamond Tennis Bracelet (3.5 ct)',
    category: 'bracelets',
    subCategory: 'Tennis Bracelets',
    price: 165000,
    originalPrice: 190000,
    discountPercent: 13,
    rating: 4.97,
    reviewsCount: 54,
    image: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A seamless continuous line of 52 bezel-set round brilliant diamonds in 18K white gold. Features double-safety clasp lock for daily elegance and gala evenings.',
    material: '18K White Gold',
    metalPurity: '18K (750)',
    stoneType: 'Natural VVS Diamonds',
    occasion: 'Everyday Luxury & Gifting',
    style: 'Contemporary Classic',
    inStock: true,
    isNew: false,
    isBestSeller: true,
    customizable: true,
    weightGrams: 14.2,
    deliveryDays: 2,
    specifications: {
      metalPurity: '18 Karat White Gold',
      diamondCarat: '3.50 cts Natural Diamonds',
      stoneClarity: 'VVS-VS Clarity, F-G Color',
      certification: 'SGL / IGI Certified',
      weight: '14.20 grams'
    },
    sizesAvailable: ['6.5 inch', '7.0 inch standard', '7.5 inch']
  },
  {
    id: 'prod_5',
    name: 'Padmavati Heritage Bridal Kundan Trousseau Set',
    category: 'bridal-jewellery',
    subCategory: 'Full Bridal Sets',
    price: 345000,
    originalPrice: 395000,
    discountPercent: 12,
    rating: 5.0,
    reviewsCount: 29,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The crowning jewel of the Adornify Bridal Vault. Complete set including Grand Choker, Rani Haar, matching Chandbali earrings, Maang Tikka, and Haathphool crafted in 22K Gold and Jadau Kundan.',
    material: '22K Gold & Jadau Kundan',
    metalPurity: '22K (916)',
    stoneType: 'Jadau Uncut Diamonds, Rubies & Basra Pearls',
    occasion: 'Grand Wedding',
    style: 'Royal Heirloom',
    inStock: true,
    isNew: true,
    isBestSeller: true,
    customizable: true,
    weightGrams: 145.0,
    deliveryDays: 5,
    specifications: {
      metalPurity: '22 Karat Gold BIS Hallmarked',
      diamondCarat: '12.50 ct Jadau Kundan',
      stoneClarity: 'Natural Untreated Rubies & Pearls',
      certification: 'Govt. BIS Hallmarked + Authenticity Card',
      weight: '145.00 grams gross'
    }
  },
  {
    id: 'prod_6',
    name: 'Celeste Diamond & Pink Tourmaline Pendant Set',
    category: 'pendant-sets',
    subCategory: 'Pendant & Earrings',
    price: 52000,
    originalPrice: 62000,
    discountPercent: 16,
    rating: 4.88,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A radiant cushion-cut pink tourmaline haloed by brilliant round diamonds, suspended from a delicate 18K rose gold chain with matching stud earrings.',
    material: '18K Rose Gold',
    metalPurity: '18K (750)',
    stoneType: 'Pink Tourmaline & Natural Diamonds',
    occasion: 'Romantic Gifting & Cocktail',
    style: 'Modern Minimalist',
    inStock: true,
    isNew: true,
    isBestSeller: false,
    customizable: true,
    weightGrams: 9.8,
    deliveryDays: 3,
    specifications: {
      metalPurity: '18 Karat Rose Gold',
      diamondCarat: '0.65 ct Diamonds + 2.20 ct Pink Tourmaline',
      stoneClarity: 'VS Clarity, G-H Color',
      certification: 'IGI Certificate Included',
      weight: '9.80 grams'
    }
  }
];

export const DESIGNS_SHOWCASE: DesignShowcase[] = [
  {
    id: 'des_1',
    name: 'Aethelgard Solitaire Vine Ring',
    category: 'Rings',
    price: 112000,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    description: 'Nature-inspired branch and leaf filigree wrapping around an oval cut center gemstone.',
    metalOptions: ['18K Rose Gold', '18K Yellow Gold', 'Platinum 950', '18K White Gold'],
    gemstoneOptions: ['Solitaire Diamond', 'Ceylon Blue Sapphire', 'Colombian Emerald', 'Pink Moissanite'],
    customizationsCount: 142,
    artisan: 'Vikram Rajput Jewellers',
    tags: ['Botanical', 'Engagement', 'Filigree'],
    aspectRatio: 'aspect-3/4'
  },
  {
    id: 'des_2',
    name: 'Mehrunissa Cascading Polki Collar',
    category: 'Necklaces',
    price: 265000,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    description: 'Grand tiered Polki uncut diamonds with natural Russian emerald bead tassels and meenakari reverse engraving.',
    metalOptions: ['22K Yellow Gold', '18K Antique Gold'],
    gemstoneOptions: ['Polki Uncut Diamonds', 'Zambian Emeralds', 'Burmese Rubies'],
    customizationsCount: 98,
    artisan: 'Jaipur Heritage Guild',
    tags: ['Bridal', 'Meenakari', 'Heritage'],
    aspectRatio: 'aspect-4/5'
  },
  {
    id: 'des_3',
    name: 'Seraphina Celestial Starburst Drop Earrings',
    category: 'Earrings',
    price: 68000,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    description: 'Art Deco geometric diamond starbursts suspending teardrop freshwater South Sea pearls.',
    metalOptions: ['18K White Gold', '18K Rose Gold', 'Platinum 950'],
    gemstoneOptions: ['Natural Diamonds', 'Moissanite D-Color', 'Tahitian Black Pearl'],
    customizationsCount: 215,
    artisan: 'Rohan Deshmukh Atelier',
    tags: ['Art Deco', 'Modern Classic', 'Pearls'],
    aspectRatio: 'aspect-3/4'
  },
  {
    id: 'des_4',
    name: 'Mayurakshi Enamelled Peacock Bangle',
    category: 'Bracelets',
    price: 135000,
    image: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=800&q=80',
    description: 'Hand-painted Banarasi blue and green enamel peacock heads with ruby eyes and round diamond accents.',
    metalOptions: ['22K Yellow Gold', '18K Yellow Gold'],
    gemstoneOptions: ['Natural Pigeon Blood Ruby', 'Basra Pearls', 'Emerald Accents'],
    customizationsCount: 67,
    artisan: 'Varanasi Master Craftsmen',
    tags: ['Enamel', 'Peacock', 'Statement'],
    aspectRatio: 'aspect-4/5'
  },
  {
    id: 'des_5',
    name: 'Infinity Halo Marquise Cut Ring',
    category: 'Rings',
    price: 94000,
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
    description: 'Elongated marquise diamond set horizontally in a floating halo with twisted diamond pavé bands.',
    metalOptions: ['Platinum 950', '18K Rose Gold', '18K Yellow Gold'],
    gemstoneOptions: ['Marquise Diamond', 'Morganite', 'Teal Sapphire'],
    customizationsCount: 180,
    artisan: 'Adornify Design Studio',
    tags: ['Contemporary', 'Marquise', 'Halo'],
    aspectRatio: 'aspect-3/4'
  },
  {
    id: 'des_6',
    name: 'Rajwada Bridal Navratna Choker',
    category: 'Bridal',
    price: 310000,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    description: 'Nine sacred gemstones aligned with astrology and high-craftsmanship in 22K hallmarked gold.',
    metalOptions: ['22K Hallmarked Gold'],
    gemstoneOptions: ['Certified Authentic Navratna 9-Gems'],
    customizationsCount: 52,
    artisan: 'Royal Mysore Artisans',
    tags: ['Navratna', 'Sacred', 'Bridal Set'],
    aspectRatio: 'aspect-4/5'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev_1',
    author: 'Tanvi Singhal',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    city: 'Mumbai',
    rating: 5,
    date: '12 Feb 2026',
    review: 'Adornify is a dream come true for brides! I booked Meera Rajput for my wedding reception makeup and got my customized rose gold choker delivered in 4 days. The makeup stayed untouched for 14 hours through heavy lights, and the jewellery is 100% hallmarked with IGI card.',
    itemPurchasedOrBooked: 'Royal Bridal Makeup & The Noor Choker',
    type: 'makeup',
    verifiedPurchase: true
  },
  {
    id: 'rev_2',
    author: 'Radhika Malhotra',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    city: 'Delhi NCR',
    rating: 5,
    date: '28 Jan 2026',
    review: 'The custom jewellery design feature is out of this world! I uploaded a photo of my grandmother vintage emerald ring that needed remaking. Vikram provided 3D video renders in 2 days and the final 18K piece was delivered to my doorstep in insured packaging. Exceptional craftsmanship!',
    itemPurchasedOrBooked: 'Bespoke Emerald & Diamond Ring Customization',
    type: 'custom',
    verifiedPurchase: true
  },
  {
    id: 'rev_3',
    author: 'Priyanka Sen',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    city: 'Bengaluru',
    rating: 5,
    date: '04 Feb 2026',
    review: 'Booked the Cocktail Glam service for my sister sangeet. The artist arrived 10 minutes prior with a sanitized Dyson kit and Charlotte Tilbury palette. The booking flow felt so effortless just like Urban Company but with ultra-luxury standards.',
    itemPurchasedOrBooked: 'Celebrity Party & Cocktail Glam',
    type: 'makeup',
    verifiedPurchase: true
  },
  {
    id: 'rev_4',
    author: 'Isha Deshmukh',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80',
    city: 'Pune',
    rating: 5,
    date: '18 Jan 2026',
    review: 'Bought the Lumière Diamond Tennis Bracelet online. I was hesitant about buying fine diamond jewellery online, but Adornify certificate verification and doorstep trial service won my trust. It sparkles incomparably!',
    itemPurchasedOrBooked: 'Lumière Diamond Tennis Bracelet',
    type: 'jewellery',
    verifiedPurchase: true
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'BK-89021',
    serviceId: 'srv_engagement',
    serviceName: 'Engagement & Sagan Glam Look',
    serviceType: 'makeup',
    serviceImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80',
    partnerId: 'pro_1',
    partnerName: 'Meera Rajput',
    partnerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    partnerRole: 'Celebrity & Senior Bridal Makeup Director',
    date: '2026-08-30',
    timeSlot: '03:30 PM',
    location: {
      type: 'home',
      address: 'Flat 902, Bayview Residences, Carter Road',
      city: 'Mumbai',
      pincode: '400050',
      landmark: 'Near Cafe Coffee Day'
    },
    clientName: 'Ananya Sharma',
    clientPhone: '+91 98201 44521',
    clientEmail: 'ananya.sharma@example.com',
    status: 'upcoming',
    price: 9500,
    taxes: 1710,
    discount: 500,
    total: 10710,
    addOns: [{ name: 'Silk Mink Lash Upgrade', price: 800 }],
    createdAt: '2026-08-20'
  },
  {
    id: 'BK-74120',
    serviceId: 'srv_party',
    serviceName: 'Celebrity Party & Cocktail Glam',
    serviceType: 'makeup',
    serviceImage: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=400&q=80',
    partnerId: 'pro_3',
    partnerName: 'Suhana Kapoor',
    partnerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    partnerRole: 'Editorial & Red Carpet Makeup Artist',
    date: '2026-07-15',
    timeSlot: '05:00 PM',
    location: {
      type: 'home',
      address: 'Flat 902, Bayview Residences, Carter Road',
      city: 'Mumbai',
      pincode: '400050'
    },
    clientName: 'Ananya Sharma',
    clientPhone: '+91 98201 44521',
    clientEmail: 'ananya.sharma@example.com',
    status: 'completed',
    price: 5500,
    taxes: 990,
    discount: 0,
    total: 6490,
    createdAt: '2026-07-10'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-55421',
    items: [
      {
        product: PRODUCTS[1], // Eternal Solitaire Diamond Ring
        quantity: 1,
        selectedSize: 'Size 14'
      }
    ],
    shippingAddress: {
      fullName: 'Ananya Sharma',
      phone: '+91 98201 44521',
      email: 'ananya.sharma@example.com',
      streetAddress: 'Flat 902, Bayview Residences, Carter Road, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050'
    },
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    status: 'shipped',
    subtotal: 185000,
    discount: 5000,
    deliveryFee: 0,
    taxes: 5400,
    grandTotal: 185400,
    orderDate: '2026-08-21',
    trackingNumber: 'ADRN-BLUE-882910',
    estimatedDelivery: '2026-08-25 (Tomorrow)'
  }
];

export const FAQS = [
  {
    q: 'How does Adornify verify makeup artists and jewellery designers?',
    a: 'Every beauty professional on Adornify undergoes a 4-step vetting process: identity verification, portfolio authentication, hygiene kit inspection (hospital-grade sterilization standards), and an in-person artistry test by our senior panel. Jewellery partners must hold BIS hallmarking licenses and GIA/IGI gemology certifications.'
  },
  {
    q: 'Are ready-made jewellery pieces certified and BIS Hallmarked?',
    a: 'Yes, 100% of our gold and diamond jewellery comes with BIS Hallmark certification, laser inscribed authenticity, and international IGI or GIA laboratory certificates for all diamonds and precious gemstones.'
  },
  {
    q: 'How does the "Customize This Design" feature work?',
    a: 'When you view any design in our Showcase, click "Customize This Design". You can swap gemstones (e.g. Diamond to Emerald), change gold purities or colors (18K Rose Gold, 22K Yellow, Platinum), enter custom engravings, and upload references. Our CAD team provides a photorealistic 3D render in 48 hours for your approval.'
  },
  {
    q: 'Can makeup artists travel to my wedding destination or home?',
    a: 'Absolutely! Our professionals provide doorstep services across major metropolitan cities (Mumbai, Delhi NCR, Bengaluru, Hyderabad, Jaipur, etc.) and can be booked for destination weddings across India and worldwide.'
  },
  {
    q: 'What is the cancellation and rescheduling policy for bookings?',
    a: 'You can reschedule or cancel any makeup appointment up to 24 hours prior to the slot with a 100% instant refund or free slot rescheduling via your customer account dashboard.'
  }
];
