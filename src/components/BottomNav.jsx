import React from 'react';
import { Home, Search, ShoppingCart, User, LayoutDashboard, Crown, Users } from 'lucide-react';

export default function BottomNav({ activeTab, onTabChange, role }) {
    const customerTabs = [
        { id: 'home', icon: <Home size={22} />, label: 'Home' },
        { id: 'search', icon: <Search size={22} />, label: 'Search' },
        { id: 'community', icon: <Users size={22} />, label: 'Community' },
        { id: 'orders', icon: <ShoppingCart size={22} />, label: 'Orders' },
        { id: 'profile', icon: <User size={22} />, label: 'Profile' },
    ];

    const sellerTabs = [
        { id: 'dashboard', icon: <LayoutDashboard size={22} />, label: 'Dashboard' },
        { id: 'orders', icon: <ShoppingCart size={22} />, label: 'Orders' },
        { id: 'community', icon: <Users size={22} />, label: 'Community' },
        { id: 'subscription', icon: <Crown size={22} />, label: 'Plan' },
        { id: 'profile', icon: <User size={22} />, label: 'Profile' },
    ];

    const tabs = role === 'seller' ? sellerTabs : customerTabs;

    return (
        <nav className="glass-panel" style={{
            position: 'fixed',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: 430,
            borderTop: '1px solid rgba(139, 92, 246, 0.2)',
            display: 'flex',
            padding: '6px 8px',
            paddingBottom: 'max(6px, env(safe-area-inset-bottom))',
            zIndex: 100,
        }}>
            {tabs.map(tab => (
                <button key={tab.id} onClick={() => onTabChange(tab.id)} style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                    padding: '8px 0',
                    color: activeTab === tab.id ? 'var(--purple-700)' : 'var(--text-tertiary)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'color 0.15s ease',
                    position: 'relative',
                }}>
                    {activeTab === tab.id && (
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            width: 24,
                            height: 3,
                            borderRadius: 2,
                            background: 'var(--purple-700)',
                        }} />
                    )}
                    {tab.icon}
                    <span style={{ fontSize: 10, fontWeight: activeTab === tab.id ? 700 : 500 }}>{tab.label}</span>
                </button>
            ))}
        </nav>
    );
}
