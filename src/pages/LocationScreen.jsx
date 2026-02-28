import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Navigation } from 'lucide-react';

export default function LocationScreen({ onComplete }) {
    const { grantLocation } = useApp();
    const { t } = useLanguage();

    const handleGrant = () => {
        grantLocation();
        onComplete?.();
    };

    return (
        <div className="page-full" style={{
            background: 'var(--cream)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 24px',
            textAlign: 'center',
        }}>
            <div className="animate-float" style={{
                width: 120, height: 120, borderRadius: 'var(--radius-full)',
                background: 'var(--accent-gradient-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32,
            }}>
                <MapPin size={56} color="var(--purple-700)" />
            </div>

            <h2 className="animate-slide-up">{t('enableLocation')}</h2>
            <p className="text-muted animate-slide-up" style={{ marginTop: 12, maxWidth: 300, lineHeight: 1.6, animationDelay: '0.1s', animationFillMode: 'both' }}>
                {t('locationDesc')}
            </p>

            <div className="animate-slide-up" style={{ width: '100%', maxWidth: 320, marginTop: 40, display: 'flex', flexDirection: 'column', gap: 12, animationDelay: '0.2s', animationFillMode: 'both' }}>
                <button className="btn btn-primary" onClick={handleGrant}>
                    <Navigation size={20} />
                    {t('allowLocation')}
                </button>
                <button className="btn btn-outline" onClick={handleGrant}>
                    {t('skipForNow')}
                </button>
            </div>

            <div style={{ marginTop: 40, padding: 16, background: 'var(--purple-50)', borderRadius: 'var(--radius-md)', maxWidth: 300 }}>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                    {t('locationPrivacy')}
                </p>
            </div>
        </div>
    );
}
