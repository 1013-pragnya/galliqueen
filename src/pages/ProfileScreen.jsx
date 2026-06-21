import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { User, Settings, LogOut, Heart, HelpCircle, Bell, Globe, ChevronRight, Crown, Check, Moon, Sun, Repeat } from 'lucide-react';

export default function ProfileScreen({ onBack, onLogout }) {
    const { currentUser, role, originalRole, logout, switchRole, selectRole, setRole } = useApp();
    const { t, language, setLanguage, languages } = useLanguage();
    const { isDark, toggleTheme } = useTheme();
    const [showLanguagePicker, setShowLanguagePicker] = useState(false);

    const handleLogout = () => {
        logout();
        onLogout?.();
    };

    const currentLang = languages.find(l => l.code === language);

    const isOriginalSeller = originalRole === 'seller';
    const isOriginalAdmin = originalRole === 'admin';
    const isCustomer = originalRole === 'customer' || originalRole === 'buyer';

    const menuItems = [
        ...(isOriginalSeller ? [{
            icon: <Repeat size={20} />,
            label: role === 'seller' ? t('switchToCustomer') : t('switchToSeller'),
            color: 'var(--success)',
            onClick: switchRole
        }] : []),
        ...(isOriginalAdmin ? [{
            icon: <Crown size={20} />,
            label: "Go to Admin Panel",
            color: 'var(--purple-700)',
            onClick: () => setRole('admin')
        }] : []),
        ...(isCustomer ? [{
            icon: <Crown size={20} />,
            label: t('becomeSeller') || "Become a Seller",
            color: 'var(--gold-500)',
            onClick: () => selectRole('seller')
        }] : []),
        { icon: <User size={20} />, label: t('editProfile'), color: 'var(--purple-600)' },
        { icon: <Bell size={20} />, label: t('notifications'), color: 'var(--purple-600)' },
        { icon: <Heart size={20} />, label: 'Favorites', color: '#EC4899' },
        {
            icon: <Globe size={20} />,
            label: t('language'),
            color: 'var(--success)',
            subtitle: `${currentLang?.flag} ${currentLang?.nativeName}`,
            onClick: () => setShowLanguagePicker(true),
        },
        {
            icon: isDark ? <Sun size={20} /> : <Moon size={20} />,
            label: isDark ? 'Light Mode' : 'Dark Mode',
            color: isDark ? '#F59E0B' : '#6366F1',
            subtitle: isDark ? '☀️' : '🌙',
            onClick: toggleTheme,
        },
        { icon: <HelpCircle size={20} />, label: t('helpSupport'), color: 'var(--gold-500)' },
        { icon: <Settings size={20} />, label: 'Settings', color: 'var(--text-tertiary)' },
    ];

    return (
        <div className="page">
            {/* Profile header */}
            <div className="card animate-slide-up" style={{
                display: 'flex', alignItems: 'center', gap: 16, padding: 20,
                background: 'var(--accent-gradient)', marginBottom: 24,
            }}>
                <div style={{
                    width: 64, height: 64, borderRadius: 'var(--radius-full)',
                    background: 'rgba(255,255,255,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
                }}>
                    👩
                </div>
                <div style={{ flex: 1 }}>
                    <h4 style={{ color: 'white' }}>{currentUser?.name || 'User'}</h4>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>
                        {currentUser?.phone || '+91 XXXXX XXXXX'}
                    </p>
                    <div className="badge badge-gold" style={{ marginTop: 6, width: 'fit-content' }}>
                        <Crown size={10} /> {role === 'seller' ? 'Seller' : role === 'admin' ? 'Admin' : 'Customer'}
                    </div>
                </div>
            </div>

            {/* Menu items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }} className="stagger">
                {menuItems.map((item, i) => (
                    <button
                        key={i}
                        className="card"
                        onClick={item.onClick}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 14,
                            padding: '14px 16px', boxShadow: 'none',
                            borderRadius: 'var(--radius-md)', background: 'var(--bg-card)',
                            cursor: item.onClick ? 'pointer' : 'default',
                        }}
                    >
                        <div style={{
                            width: 40, height: 40, borderRadius: 'var(--radius-sm)',
                            background: `${item.color}15`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color,
                        }}>
                            {item.icon}
                        </div>
                        <span style={{ flex: 1, textAlign: 'left', fontWeight: 500 }}>{item.label}</span>
                        {item.subtitle && <span className="text-sm text-muted">{item.subtitle}</span>}
                        <ChevronRight size={18} color="var(--text-tertiary)" />
                    </button>
                ))}
            </div>

            {/* Logout */}
            <button className="btn" onClick={handleLogout} style={{
                marginTop: 24, color: 'var(--error)', background: 'var(--error-bg)', fontWeight: 600,
            }}>
                <LogOut size={20} /> {t('logout')}
            </button>

            <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-tertiary)', marginTop: 24 }}>
                GalliQueen v1.0 — Made with 💜 for Women
            </p>

            {/* Language Picker Modal */}
            {showLanguagePicker && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 1000,
                    display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                }}>
                    <div
                        onClick={() => setShowLanguagePicker(false)}
                        style={{
                            position: 'absolute', inset: 0,
                            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
                        }}
                    />
                    <div style={{
                        position: 'relative', width: '100%', maxWidth: 420,
                        background: 'var(--bg-card)',
                        borderRadius: '24px 24px 0 0', padding: 24,
                    }}>
                        <h3 style={{ textAlign: 'center', marginBottom: 20 }}>
                            🌐 {t('language')}
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {languages.map(lang => (
                                <button
                                    key={lang.code}
                                    onClick={() => {
                                        setLanguage(lang.code);
                                        setShowLanguagePicker(false);
                                    }}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 14,
                                        padding: '16px 20px',
                                        background: language === lang.code
                                            ? 'var(--purple-50)'
                                            : 'var(--bg-input)',
                                        border: language === lang.code ? '2px solid var(--purple-400)' : '2px solid transparent',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer', transition: 'all 0.2s',
                                    }}
                                >
                                    <span style={{ fontSize: 24 }}>{lang.flag}</span>
                                    <div style={{ flex: 1, textAlign: 'left' }}>
                                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{lang.nativeName}</div>
                                        <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{lang.name}</div>
                                    </div>
                                    {language === lang.code && (
                                        <Check size={20} color="var(--purple-600)" />
                                    )}
                                </button>
                            ))}
                        </div>
                        <button
                            className="btn btn-outline"
                            onClick={() => setShowLanguagePicker(false)}
                            style={{ marginTop: 16 }}
                        >
                            {t('cancel')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
