import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  PageType, 
  ServiceItem, 
  PartnerProfessional, 
  Product, 
  DesignShowcase, 
  CartItem, 
  Booking, 
  Order, 
  CustomDesignRequest, 
  UserProfile, 
  ToastMessage 
} from '../types';
import { 
  SERVICES, 
  PROFESSIONALS, 
  PRODUCTS, 
  DESIGNS_SHOWCASE, 
  INITIAL_USER, 
  INITIAL_BOOKINGS, 
  INITIAL_ORDERS 
} from '../data/mockData';

interface AppContextType {
  currentPage: PageType;
  navigateTo: (page: PageType, payload?: any) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  
  // Cart & Wishlist
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedSize?: string, customNote?: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, deltaOrValue: number) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotal: number;
  cartTaxes: number;
  cartGrandTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;

  // Bookings & Orders
  bookings: Booking[];
  createBooking: (data: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  cancelBooking: (bookingId: string) => void;
  rescheduleBooking: (bookingId: string, newDate: string, newSlot: string) => void;
  
  orders: Order[];
  createOrder: (data: Omit<Order, 'id' | 'orderDate' | 'trackingNumber'>) => Order;

  // Custom Requests
  customRequests: CustomDesignRequest[];
  submitCustomDesignRequest: (request: Omit<CustomDesignRequest, 'id' | 'createdAt' | 'status'>) => void;

  // Modals & Selection states
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  viewProductDetail: (product: Product) => void;
  
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  isBookingModalOpen: boolean;
  preSelectedService: ServiceItem | null;
  preSelectedPartner: PartnerProfessional | null;
  openBookingFlow: (service?: ServiceItem, partner?: PartnerProfessional) => void;
  closeBookingFlow: () => void;

  isCustomizeModalOpen: boolean;
  selectedDesignForCustomize: DesignShowcase | null;
  openCustomizeModal: (design: DesignShowcase) => void;
  closeCustomizeModal: () => void;

  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Role Switcher for Live Demo (Customer, Partner, Admin)
  currentRole: 'customer' | 'partner' | 'admin';
  setCurrentRole: (role: 'customer' | 'partner' | 'admin') => void;

  // User Profile
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;

  // Toast
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error', actionLabel?: string, onAction?: () => void) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedCity, setSelectedCity] = useState<string>('Mumbai');
  const [currentRole, setCurrentRole] = useState<'customer' | 'partner' | 'admin'>('customer');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('adornify_cart');
      return saved ? JSON.parse(saved) : [{
        id: 'c_init_1',
        product: PRODUCTS[0],
        quantity: 1,
        selectedSize: '15 inch adjustable'
      }];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Wishlist state
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('adornify_wishlist');
      return saved ? JSON.parse(saved) : ['prod_1', 'des_1', 'prod_2'];
    } catch {
      return ['prod_1', 'des_1'];
    }
  });

  // Bookings state
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('adornify_bookings');
      return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    } catch {
      return INITIAL_BOOKINGS;
    }
  });

  // Orders state
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('adornify_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // Custom Requests
  const [customRequests, setCustomRequests] = useState<CustomDesignRequest[]>([
    {
      id: 'REQ-4912',
      ideaTitle: 'Heritage Emerald & Diamond Halo Ring',
      baseDesignName: 'Aethelgard Solitaire Vine Ring',
      category: 'Rings',
      preferredMetal: '18K Rose Gold',
      gemstone: 'Colombian Emerald',
      sizeOrLength: 'Size 14',
      budgetRange: '₹1,00,000 - ₹1,50,000',
      notes: 'Please add filigree leaf engravings along the inner shank.',
      contactName: 'Ananya Sharma',
      contactPhone: '+91 98201 44521',
      contactEmail: 'ananya.sharma@example.com',
      status: 'materials_selected',
      estimatedQuote: 128000,
      assignedDesigner: 'Vikram Rajput Jewellers',
      createdAt: '2026-08-18'
    }
  ]);

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<ServiceItem | null>(null);
  const [preSelectedPartner, setPreSelectedPartner] = useState<PartnerProfessional | null>(null);
  const [isCustomizeModalOpen, setIsCustomizeModalOpen] = useState(false);
  const [selectedDesignForCustomize, setSelectedDesignForCustomize] = useState<DesignShowcase | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('adornify_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('adornify_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('adornify_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error(e);
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem('adornify_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  // Toast handler
  const showToast = (
    title: string, 
    message: string, 
    type: 'success' | 'info' | 'warning' | 'error' = 'success',
    actionLabel?: string,
    onAction?: () => void
  ) => {
    const id = 'toast_' + Date.now() + Math.random().toString(36).substring(2, 5);
    const newToast: ToastMessage = { id, title, message, type, actionLabel, onAction };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const navigateTo = (page: PageType, payload?: any) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'product-detail' && payload) {
      setSelectedProduct(payload);
    }
    setCurrentPage(page);
  };

  const viewProductDetail = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('product-detail', product);
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1, selectedSize?: string, customNote?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          id: 'cart_' + Date.now() + Math.random().toString(36).substring(2, 5),
          product,
          quantity,
          selectedSize,
          customNote
        }
      ];
    });

    showToast(
      'Added to Cart',
      `${product.name} has been added to your shopping bag.`,
      'success',
      'View Cart',
      () => setIsCartOpen(true)
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Removed from Cart', 'Item removed from your bag.', 'info');
  };

  const updateCartQuantity = (cartItemId: string, deltaOrValue: number) => {
    setCart((prev) => 
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + deltaOrValue;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartTaxes = Math.round(cartSubtotal * 0.03); // 3% GST on fine jewellery in India
  const cartGrandTotal = cartSubtotal + cartTaxes;

  // Wishlist toggle
  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from Wishlist', 'Item removed from your saved pieces.', 'info');
        return prev.filter((item) => item !== id);
      } else {
        showToast('Saved to Wishlist', 'Item added to your luxury wishlist.', 'success');
        return [...prev, id];
      }
    });
  };

  const isInWishlist = (id: string) => wishlist.includes(id);

  // Booking Flow operations
  const openBookingFlow = (service?: ServiceItem, partner?: PartnerProfessional) => {
    setPreSelectedService(service || SERVICES[0]);
    setPreSelectedPartner(partner || null);
    setIsBookingModalOpen(true);
  };

  const closeBookingFlow = () => {
    setIsBookingModalOpen(false);
    setPreSelectedService(null);
    setPreSelectedPartner(null);
  };

  const createBooking = (data: Omit<Booking, 'id' | 'createdAt'>): Booking => {
    const newBooking: Booking = {
      ...data,
      id: 'BK-' + Math.floor(10000 + Math.random() * 90000),
      createdAt: new Date().toISOString().split('T')[0]
    };

    setBookings((prev) => [newBooking, ...prev]);
    showToast(
      'Service Booking Confirmed!',
      `Your appointment with ${newBooking.partnerName} is confirmed for ${newBooking.date} at ${newBooking.timeSlot}.`,
      'success'
    );
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
    showToast('Booking Cancelled', `Booking #${bookingId} has been cancelled.`, 'info');
  };

  const rescheduleBooking = (bookingId: string, newDate: string, newSlot: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? { ...b, date: newDate, timeSlot: newSlot, status: 'upcoming' }
          : b
      )
    );
    showToast('Appointment Rescheduled', `New appointment set for ${newDate} at ${newSlot}.`, 'success');
  };

  // Order Flow operations
  const createOrder = (data: Omit<Order, 'id' | 'orderDate' | 'trackingNumber'>): Order => {
    const newOrder: Order = {
      ...data,
      id: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
      orderDate: new Date().toISOString().split('T')[0],
      trackingNumber: 'ADRN-BLUE-' + Math.floor(100000 + Math.random() * 900000)
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast(
      'Order Placed Successfully!',
      `Order #${newOrder.id} confirmed. Insured tracking is active.`,
      'success'
    );
    return newOrder;
  };

  // Custom Design Request operations
  const submitCustomDesignRequest = (requestData: Omit<CustomDesignRequest, 'id' | 'createdAt' | 'status'>) => {
    const newRequest: CustomDesignRequest = {
      ...requestData,
      id: 'REQ-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString().split('T')[0],
      status: 'pending_review'
    };

    setCustomRequests((prev) => [newRequest, ...prev]);
    showToast(
      'Customization Request Submitted!',
      'Our Master CAD Jeweller will review your specifications and send 3D renders within 48 hours.',
      'success'
    );
  };

  // Quick View
  const openQuickView = (product: Product) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  // Customize Modal
  const openCustomizeModal = (design: DesignShowcase) => {
    setSelectedDesignForCustomize(design);
    setIsCustomizeModalOpen(true);
  };
  const closeCustomizeModal = () => {
    setIsCustomizeModalOpen(false);
    setSelectedDesignForCustomize(null);
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigateTo,
        selectedCity,
        setSelectedCity,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotalCount,
        cartSubtotal,
        cartTaxes,
        cartGrandTotal,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        bookings,
        createBooking,
        cancelBooking,
        rescheduleBooking,
        orders,
        createOrder,
        customRequests,
        submitCustomDesignRequest,
        selectedProduct,
        setSelectedProduct,
        viewProductDetail,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        isBookingModalOpen,
        preSelectedService,
        preSelectedPartner,
        openBookingFlow,
        closeBookingFlow,
        isCustomizeModalOpen,
        selectedDesignForCustomize,
        openCustomizeModal,
        closeCustomizeModal,
        isSearchOpen,
        setIsSearchOpen,
        currentRole,
        setCurrentRole,
        user,
        setUser,
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
