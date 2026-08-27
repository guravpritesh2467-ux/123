export type PageType = 
  | 'home'
  | 'makeup'
  | 'jewellery'
  | 'shop'
  | 'designs'
  | 'about'
  | 'partner'
  | 'contact'
  | 'product-detail'
  | 'account'
  | 'partner-dashboard'
  | 'admin-dashboard'
  | 'checkout';

export type ServiceCategory = 
  | 'makeup'
  | 'jewellery'
  | 'jewellery_design'
  | 'bridal'
  | 'party'
  | 'engagement'
  | 'reception'
  | 'photoshoot'
  | 'traditional'
  | 'hd-makeup'
  | 'hair-styling'
  | 'makeup-consultation'
  | 'custom-jewellery'
  | 'jewellery-consultation'
  | 'jewellery-restoration';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  type?: 'makeup' | 'jewellery';
  shortDescription: string;
  fullDescription: string;
  startingPrice: number;
  originalPrice?: number;
  duration: string;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery?: string[];
  inclusions: string[];
  highlights?: string[];
  popular?: boolean;
  featured?: boolean;
}

export interface PartnerProfessional {
  id: string;
  name: string;
  role: string;
  category: 'makeup' | 'jewellery' | 'both';
  serviceCategory?: 'makeup' | 'jewellery' | 'both';
  avatar: string;
  rating: number;
  reviewsCount: number;
  bookingsCount: number;
  experienceYears: number;
  startingPrice: number;
  distanceKm: number;
  city: string;
  verified: boolean;
  isVerified?: boolean;
  featured?: boolean;
  badges: string[];
  specialties: string[];
  availableSlots: string[];
  bio: string;
  portfolioImages: string[];
  languages: string[];
}

export type ProductCategory = 
  | 'necklaces'
  | 'earrings'
  | 'rings'
  | 'bracelets'
  | 'bridal-jewellery'
  | 'pendant-sets'
  | 'customizable-designs'
  | 'new-arrivals'
  | 'best-sellers';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory | string;
  subCategory?: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  galleryImages: string[];
  description: string;
  material: string;
  metalPurity: string;
  stoneType: string;
  occasion: string;
  style: string;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  customizable: boolean;
  weightGrams: number;
  deliveryDays: number;
  specifications: {
    metalPurity: string;
    diamondCarat?: string;
    stoneClarity?: string;
    certification: string;
    dimensions?: string;
    weight: string;
  };
  sizesAvailable?: string[];
}

export interface DesignShowcase {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  metalOptions: string[];
  gemstoneOptions: string[];
  customizationsCount?: number;
  customizationCount?: number;
  artisan: string;
  tags: string[];
  aspectRatio?: string;
}

export interface CartItem {
  id: string; // unique cart line item id
  product: Product;
  quantity: number;
  selectedSize?: string;
  customNote?: string;
  customizationDetails?: {
    metalColor?: string;
    gemstone?: string;
    engraving?: string;
  };
}

export interface Booking {
  id: string;
  serviceId?: string;
  serviceName: string;
  serviceType?: 'makeup' | 'jewellery';
  serviceImage?: string;
  partnerId?: string;
  partnerName?: string;
  partnerAvatar?: string;
  partnerRole?: string;
  customerName?: string;
  customerPhone?: string;
  customerEmail?: string;
  professionalName?: string;
  scheduledDate?: string;
  date?: string;
  timeSlot: string;
  location: {
    type: 'home' | 'studio' | string;
    address: string;
    city: string;
    pincode?: string;
    landmark?: string;
  };
  clientName?: string;
  clientPhone?: string;
  clientEmail?: string;
  status: 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'upcoming';
  price?: number;
  finalPrice?: number;
  taxes?: number;
  discount?: number;
  total?: number;
  otp?: string;
  addOns?: Array<{ name: string; price: number }>;
  createdAt?: string;
  specialInstructions?: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  customNote?: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  shippingAddress: {
    fullName: string;
    phone: string;
    email: string;
    streetAddress: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  paymentStatus: 'paid' | 'pending';
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'dispatched' | 'out_for_delivery';
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  grandTotal: number;
  orderDate: string;
  trackingNumber: string;
  estimatedDelivery: string;
}

export interface CustomDesignRequest {
  id: string;
  designId?: string;
  baseDesignName?: string;
  baseImage?: string;
  ideaTitle: string;
  category: string;
  preferredMetal: string;
  gemstone: string;
  sizeOrLength: string;
  budgetRange: string;
  pendantOrAccents?: string;
  engravingText?: string;
  inspirationImageUrl?: string;
  notes: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  status: 'under_review' | 'cad_rendering' | 'customer_approval' | 'in_production' | 'completed' | 'pending_review' | 'sketch_ready' | 'materials_selected' | 'crafting' | 'ready';
  estimatedQuote: number;
  assignedDesigner?: string;
  createdAt?: string;
}

export interface Review {
  id: string;
  author?: string;
  userName?: string;
  avatar: string;
  city?: string;
  rating: number;
  date?: string;
  review?: string;
  comment?: string;
  itemPurchasedOrBooked?: string;
  serviceUsed?: string;
  type?: 'makeup' | 'jewellery' | 'custom';
  verifiedPurchase?: boolean;
  images?: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  membershipTier: 'Silver Member' | 'Gold Adorn Member' | 'Diamond Elite' | string;
  rewardPoints: number;
  city: string;
  addresses: Array<{
    id: string;
    label?: string;
    type?: 'Home' | 'Work' | 'Other' | string;
    name?: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    phone?: string;
    isDefault: boolean;
  }>;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}
