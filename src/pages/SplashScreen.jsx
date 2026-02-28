import React, { useEffect, useState } from 'react';
import Logo from '../components/Logo';

export default function SplashScreen({ onFinish }) {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShow(false);
            onFinish?.();
        }, 2500);
        return () => clearTimeout(timer);
    }, [onFinish]);

    if (!show) return null;

    return (
        <div className="page-full" style={{
            background: 'linear-gradient(160deg, #5B21B6 0%, #7C1D3E 60%, #3B0764 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
        }}>
            <div className="animate-scale-in" style={{ animationDuration: '0.8s' }}>
                <Logo size={160} showText={false} />
            </div>

            <div className="animate-slide-up" style={{ textAlign: 'center', animationDelay: '0.4s', animationFillMode: 'both' }}>
                <h1 style={{ color: '#FFFFFF', fontSize: 40, fontWeight: 800, letterSpacing: 1 }}>
                    GalliQueen
                </h1>
                <p style={{ color: '#D4A843', fontSize: 16, fontWeight: 500, marginTop: 8 }}>
                    👑 Grow Beyond Your Galli
                </p>
            </div>

            <div className="animate-fade-in" style={{
                position: 'absolute',
                bottom: 48,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                animationDelay: '1s',
                animationFillMode: 'both',
            }}>
                <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '3px solid rgba(212,168,67,0.3)',
                    borderTopColor: '#D4A843',
                    animation: 'spin 1s linear infinite',
                }} />
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
                    Empowering Women Entrepreneurs
                </p>
            </div>

            <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
