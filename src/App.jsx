import React, { useState, useCallback } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LoginScreen from './pages/LoginScreen';
import RoleSelectScreen from './pages/RoleSelectScreen';
import LocationScreen from './pages/LocationScreen';
import HomeScreen from './pages/HomeScreen';

import SellerProfileScreen from './pages/SellerProfileScreen';
import AddProductScreen from './pages/AddProductScreen';
import OrdersScreen from './pages/OrdersScreen';
import ProfileScreen from './pages/ProfileScreen';
import SubscriptionScreen from './pages/SubscriptionScreen';
import SellerDashboard from './pages/SellerDashboard';
import CheckoutScreen from './pages/CheckoutScreen';
import AdminPanel from './pages/AdminPanel';
import CommunityScreen from './pages/CommunityScreen';
import BottomNav from './components/BottomNav';
import InstallPrompt from './components/InstallPrompt';
import ChatSupport from './components/ChatSupport';
import { BotMessageSquare } from 'lucide-react';

function AppContent() {
  const { isLoggedIn, role, locationGranted, kycVerified, hasSession, setRole } = useApp();

  // Navigation state

  const [otpVerified, setOtpVerified] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState(null);
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);


  // Auth flow
  if (!otpVerified && !hasSession) {
    return <LoginScreen onLoginSuccess={() => setOtpVerified(true)} />;
  }

  if (!isLoggedIn) {
    return <RoleSelectScreen onRoleSelect={(r) => {
      if (r === 'admin') {
        setActiveTab('admin');
      } else if (r === 'seller') {
        setActiveTab('dashboard');
      } else {
        setActiveTab('home');
      }
    }} />;
  }

  if (!locationGranted) {
    return <LocationScreen onComplete={() => { }} />;
  }

  // Handle EXPIRED subscription restriction on certain pages? Optional based on client requirements, but handled in context.

  // Admin flow
  if (role === 'admin') {

    return (
      <AdminPanel onBack={() => {
        setRole('buyer');
        setActiveTab('home');
      }} />
    );
  }

  // Sub-screens
  if (currentScreen === 'seller-profile' && selectedSeller) {
    return (
      <SellerProfileScreen
        seller={selectedSeller}
        onBack={() => { setCurrentScreen(null); setSelectedSeller(null); }}
        onCall={(phone) => alert(`Calling ${phone}`)}
        onChat={(seller) => alert(`Chat with ${seller.businessName}`)}
        onProductSelect={(product) => {
          setSelectedProduct(product);
          setCurrentScreen('checkout');
        }}
      />
    );
  }

  if (currentScreen === 'checkout' && selectedProduct) {
    return (
      <CheckoutScreen
        product={selectedProduct}
        seller={selectedSeller || { id: selectedProduct.sellerId }}
        onBack={() => { setCurrentScreen(selectedSeller ? 'seller-profile' : null); setSelectedProduct(null); }}
        onComplete={() => {
          setCurrentScreen(null);
          setSelectedProduct(null);
          setActiveTab('orders'); // Redirect to orders tab after purchase
        }}
      />
    );
  }

  if (currentScreen === 'add-product') {
    return (
      <AddProductScreen
        productToEdit={productToEdit}
        onBack={() => {
          setCurrentScreen(null);
          setProductToEdit(null);
        }}
        onSave={(product) => {
          setCurrentScreen(null);
          setProductToEdit(null);
        }}
      />
    );
  }

  if (currentScreen === 'subscription') {
    return <SubscriptionScreen onBack={() => setCurrentScreen(null)} />;
  }

  // Tab-based navigation
  const renderTab = () => {
    if (role === 'seller') {
      switch (activeTab) {
        case 'dashboard':
          return (
            <SellerDashboard
              onAddProduct={(prod) => {
                setProductToEdit(prod || null);
                setCurrentScreen('add-product');
              }}
              onViewOrders={() => setActiveTab('orders')}
              onSubscription={() => setCurrentScreen('subscription')}
            />
          );
        case 'orders':
          return <OrdersScreen onBack={() => setActiveTab('dashboard')} />;
        case 'community':
          return <CommunityScreen />;
        case 'subscription':
          return <SubscriptionScreen onBack={() => setActiveTab('dashboard')} />;
        case 'profile':
          return <ProfileScreen onLogout={() => { setOtpVerified(false); }} />;
        default:
          return (
            <SellerDashboard
              onAddProduct={(prod) => {
                setProductToEdit(prod || null);
                setCurrentScreen('add-product');
              }}
              onViewOrders={() => setActiveTab('orders')}
              onSubscription={() => setCurrentScreen('subscription')}
            />
          );
      }
    }

    // Customer tabs
    switch (activeTab) {
      case 'home':
      case 'search':
        return (
          <HomeScreen
            onSellerClick={(seller) => {
              setSelectedSeller(seller);
              setCurrentScreen('seller-profile');
            }}
          />
        );
      case 'community':
        return <CommunityScreen />;
      case 'orders':
        return <OrdersScreen onBack={() => setActiveTab('home')} />;
      case 'profile':
        return <ProfileScreen onLogout={() => { setOtpVerified(false); }} />;
      default:
        return (
          <HomeScreen
            onSellerClick={(seller) => {
              setSelectedSeller(seller);
              setCurrentScreen('seller-profile');
            }}
          />
        );
    }
  };

  return (
    <>
      <div key={activeTab + (currentScreen || '')} className="page-transition" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {renderTab()}
      </div>

      {/* AI Chat FAB */}
      {isLoggedIn && !isChatOpen && role !== 'admin' && (
        <button
          className="animate-pop-in"
          onClick={() => setIsChatOpen(true)}
          style={{
            position: 'fixed',
            bottom: 80, // Above bottom nav
            right: 20,
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'var(--accent-gradient)',
            color: 'white',
            border: 'none',
            boxShadow: '0 8px 24px rgba(157, 23, 77, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 999
          }}
        >
          <BotMessageSquare size={28} />
        </button>
      )}

      {isChatOpen && <ChatSupport onClose={() => setIsChatOpen(false)} />}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} role={role} />
      <InstallPrompt />
    </>
  );
}

export default function App() {
  return <AppContent />;
}
