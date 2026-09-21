import React, { useState, useEffect } from 'react';
import { PosProvider, usePos } from './context/PosContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { InteractiveDemoBanner } from './components/InteractiveDemoBanner';
import { DashboardView } from './components/DashboardView';
import { IntentionsView } from './components/IntentionsView';
import { StockView } from './components/StockView';
import { ProductsView } from './components/ProductsView';
import { CustomersView } from './components/CustomersView';
import { QrCodeView } from './components/QrCodeView';
import { PhysicalDeviceView } from './components/PhysicalDeviceView';
import { ValidationResearchView } from './components/ValidationResearchView';
import { PricingPlansView } from './components/PricingPlansView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { AnalyticsView } from './components/AnalyticsView';
import { PublicInterestPage } from './components/PublicInterestPage';
import { ProductModal } from './components/ProductModal';
import { NewIntentionModal } from './components/NewIntentionModal';
import { CustomerDetailModal } from './components/CustomerDetailModal';
import { StockArrivalAlertModal } from './components/StockArrivalAlertModal';
import { WhatsAppSimulatorModal } from './components/WhatsAppSimulatorModal';
import { Product } from './types';

const MainAppContent: React.FC = () => {
  const { activeView, setActiveView } = usePos();
  const [showDemoGuide, setShowDemoGuide] = useState(true);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [isIntentionModalOpen, setIsIntentionModalOpen] = useState(false);

  // Check URL hash for direct public interest page routing
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#interesse') {
        setActiveView('public_interest');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [setActiveView]);

  // If user is viewing the dedicated public client page
  if (activeView === 'public_interest') {
    return (
      <div>
        <PublicInterestPage />
        <StockArrivalAlertModal />
        <WhatsAppSimulatorModal />
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <DashboardView
            onOpenNewIntentionModal={() => setIsIntentionModalOpen(true)}
            onOpenNewProductModal={() => {
              setProductToEdit(null);
              setIsProductModalOpen(true);
            }}
          />
        );
      case 'intentions':
        return (
          <IntentionsView
            onOpenNewIntentionModal={() => setIsIntentionModalOpen(true)}
          />
        );
      case 'stock':
        return (
          <StockView
            onOpenNewProductModal={() => {
              setProductToEdit(null);
              setIsProductModalOpen(true);
            }}
          />
        );
      case 'products':
        return (
          <ProductsView
            onOpenNewProductModal={() => {
              setProductToEdit(null);
              setIsProductModalOpen(true);
            }}
            onEditProduct={(product) => {
              setProductToEdit(product);
              setIsProductModalOpen(true);
            }}
          />
        );
      case 'opportunities':
        return <OpportunitiesView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'customers':
        return <CustomersView />;
      case 'qrcode':
        return <QrCodeView />;
      case 'device':
        return <PhysicalDeviceView />;
      case 'validation':
        return <ValidationResearchView />;
      case 'pricing':
        return <PricingPlansView />;
      default:
        return (
          <DashboardView
            onOpenNewIntentionModal={() => setIsIntentionModalOpen(true)}
            onOpenNewProductModal={() => {
              setProductToEdit(null);
              setIsProductModalOpen(true);
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        onOpenNewIntentionModal={() => setIsIntentionModalOpen(true)}
        onOpenNewProductModal={() => {
          setProductToEdit(null);
          setIsProductModalOpen(true);
        }}
        showDemoGuide={showDemoGuide}
        setShowDemoGuide={setShowDemoGuide}
      />

      {/* Interactive Presentation Demo Guide Banner (Collapsible) */}
      {showDemoGuide && (
        <InteractiveDemoBanner onClose={() => setShowDemoGuide(false)} />
      )}

      {/* Main App Layout */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Dynamic Center Stage */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Modals */}
      <ProductModal
        isOpen={isProductModalOpen}
        onClose={() => {
          setIsProductModalOpen(false);
          setProductToEdit(null);
        }}
        productToEdit={productToEdit}
      />

      <NewIntentionModal
        isOpen={isIntentionModalOpen}
        onClose={() => setIsIntentionModalOpen(false)}
      />

      <CustomerDetailModal />
      <StockArrivalAlertModal />
      <WhatsAppSimulatorModal />
    </div>
  );
};

export default function App() {
  return (
    <PosProvider>
      <MainAppContent />
    </PosProvider>
  );
}
