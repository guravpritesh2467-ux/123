import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { Toast } from './components/common/Toast';
import { BookingModal } from './components/booking/BookingModal';
import { CustomizeDesignModal } from './components/customization/CustomizeDesignModal';
import { QuickViewModal } from './components/products/QuickViewModal';
import { GlobalSearchModal } from './components/search/GlobalSearchModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { HomePage } from './components/home/HomePage';
import { MakeupServicesPage } from './components/services/MakeupServicesPage';
import { JewelleryServicesPage } from './components/services/JewelleryServicesPage';
import { ShopJewelleryPage } from './components/shop/ShopJewelleryPage';
import { DesignsGalleryPage } from './components/designs/DesignsGalleryPage';
import { ProductDetailView } from './components/products/ProductDetailView';
import { CheckoutView } from './components/cart/CheckoutView';
import { AccountDashboard } from './components/account/AccountDashboard';
import { PartnerPortal } from './components/partner/PartnerPortal';

const MainAppContent: React.FC = () => {
  const { currentView, selectedProductForDetail } = useApp();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedProductForDetail]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage />;
      case 'makeup':
        return <MakeupServicesPage />;
      case 'jewellery':
        return <JewelleryServicesPage />;
      case 'shop':
        return <ShopJewelleryPage />;
      case 'designs':
        return <DesignsGalleryPage />;
      case 'product-detail':
        return selectedProductForDetail ? (
          <ProductDetailView product={selectedProductForDetail} />
        ) : (
          <ShopJewelleryPage />
        );
      case 'checkout':
        return <CheckoutView />;
      case 'account':
        return <AccountDashboard />;
      case 'partner':
        return <PartnerPortal />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F2] text-[#2D0C15] font-sans selection:bg-[#FCE8EB] selection:text-[#5C1D2E]">
      {/* Universal Header */}
      <Header />

      {/* Dynamic View Body */}
      <main className="flex-1 pb-20 md:pb-0">
        {renderCurrentView()}
      </main>

      {/* Universal Footer */}
      <Footer />

      {/* Sticky Mobile Bottom Navigation */}
      <MobileBottomNav />

      {/* Global Modals & Drawers */}
      <BookingModal />
      <CustomizeDesignModal />
      <QuickViewModal />
      <GlobalSearchModal />
      <CartDrawer />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
