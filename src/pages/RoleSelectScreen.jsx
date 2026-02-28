import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Store, ShoppingBag, Shield } from 'lucide-react';

export default function RoleSelectScreen({ onRoleSelect }) {
    const { selectRole } = useApp();
    const { t } = useLanguage();

    const handleSelect = (role) => {
        selectRole(role);
        onRoleSelect?.(role);
    };

    return (
        <div className="page-full" style={{
            background: 'var(--cream)',
            display: 'flex',
            flexDirection: 'column',
            padding: '48px 24px 32px',
        }}>
            <div className="animate-slide-up" style={{ textAlign: 'center', marginBottom: 40 }}>
                <h2>{t('welcomeTitle')}</h2>
                <p className="text-muted" style={{ marginTop: 8 }}>{t('welcomeSubtitle')}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }} className="stagger">
                <button
                    className="card card-elevated"
                    onClick={() => handleSelect('seller')}
                    style={{ display: 'flex', alignItems: 'center', gap: 20, padding: 24, cursor: 'pointer', textAlign: 'left', border: '2px solid transparent', transition: 'all 0.2s ease' }}
                    onMouseOver={e => e.currentTarget.style.borderColor = 'var(--purple-400)'}
                    onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}
                >
                    <div style={{ width: 72, height: 72, borderRadius: 'var(--radius-lg)', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Store size={36} color="white" />
                    </div>
                    <div>
                        <h3 style={{ marginBottom: 4 }}>{t('iAmSeller')}</h3>
                        <p className="text-sm text-muted">{t('sellerDesc')}</p>
                        <div className="badge badge-gold" style={{ marginTop: 8 }}>{t('firstThreeMonthsFree')}</div>
                    </div>
                </button>

                <button
                    className="card card-elevated"
                    onClick={() => handleSelect('buyer')}
                    style={{ display: 'flex', alignItems: 'center', gap: 20, padding: 24, cursor: 'pointer', textAlign: 'left', border: '2px solid transparent', transition: 'all 0.2s ease' }}
                    onMouseOver={e => e.currentTarget.style.borderColor = 'var(--purple-400)'}
                    onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}
                >
                    <div style={{ width: 72, height: 72, borderRadius: 'var(--radius-lg)', background: 'linear-gradient(135deg, #D4A843, #B8860B)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <ShoppingBag size={36} color="white" />
                    </div>
                    <div>
                        <h3 style={{ marginBottom: 4 }}>{t('iAmCustomer')}</h3>
                        <p className="text-sm text-muted">{t('customerDesc')}</p>
                        <div className="badge badge-purple" style={{ marginTop: 8 }}>{t('freeToUse')}</div>
                    </div>
                </button>

                <button
                    className="card"
                    onClick={() => handleSelect('admin')}
                    style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, cursor: 'pointer', textAlign: 'left', opacity: 0.7 }}
                >
                    <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'var(--purple-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Shield size={24} color="var(--purple-700)" />
                    </div>
                    <div>
                        <h4>{t('adminPanel')}</h4>
                        <p className="text-xs text-muted">{t('manageVerify')}</p>
                    </div>
                </button>
            </div>
        </div>
    );
}
