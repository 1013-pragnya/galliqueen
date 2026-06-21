import { useState, useEffect } from 'react';
import { Download, X, Share } from 'lucide-react';

export default function InstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [showPrompt, setShowPrompt] = useState(false);
    const [isIOS, setIsIOS] = useState(false);
    const [isInstalled, setIsInstalled] = useState(false);

    useEffect(() => {
        // Check if already installed
        if (window.matchMedia('(display-mode: standalone)').matches) {
            setIsInstalled(true);
            return;
        }

        // Don't show in local development/localhost
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            return;
        }

        // Check if dismissed recently (don't show again for 3 days)
        const dismissed = localStorage.getItem('gq-install-dismissed');
        if (dismissed) {
            const dismissedTime = parseInt(dismissed, 10);
            if (Date.now() - dismissedTime < 3 * 24 * 60 * 60 * 1000) return;
        }

        // Detect iOS
        const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        setIsIOS(isIOSDevice);

        if (isIOSDevice) {
            // Show iOS instructions after a delay
            const timer = setTimeout(() => setShowPrompt(true), 5000);
            return () => clearTimeout(timer);
        }

        // Listen for Android/Chrome install prompt
        const handler = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setTimeout(() => setShowPrompt(true), 3000);
        };

        window.addEventListener('beforeinstallprompt', handler);

        // Listen for successful install
        window.addEventListener('appinstalled', () => {
            setIsInstalled(true);
            setShowPrompt(false);
            setDeferredPrompt(null);
        });

        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleInstall = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            setShowPrompt(false);
        }
        setDeferredPrompt(null);
    };

    const handleDismiss = () => {
        setShowPrompt(false);
        localStorage.setItem('gq-install-dismissed', Date.now().toString());
    };

    if (isInstalled || !showPrompt) return null;

    return (
        <div style={styles.overlay}>
            <div style={styles.card}>
                <button onClick={handleDismiss} style={styles.closeBtn}>
                    <X size={20} />
                </button>

                <div style={styles.iconRow}>
                    <img src="/icon-192.png" alt="GalliQueen" style={styles.icon} />
                </div>

                <h3 style={styles.title}>Install GalliQueen 👑</h3>
                <p style={styles.subtitle}>
                    Add to your home screen for a full-screen mobile app experience!
                </p>

                {isIOS ? (
                    <div style={styles.iosInstructions}>
                        <p style={styles.step}>
                            <span style={styles.stepNum}>1</span>
                            Tap the <Share size={16} style={{ verticalAlign: 'middle' }} /> <strong>Share</strong> button
                        </p>
                        <p style={styles.step}>
                            <span style={styles.stepNum}>2</span>
                            Scroll down and tap <strong>"Add to Home Screen"</strong>
                        </p>
                        <p style={styles.step}>
                            <span style={styles.stepNum}>3</span>
                            Tap <strong>"Add"</strong> to confirm
                        </p>
                    </div>
                ) : (
                    <button onClick={handleInstall} style={styles.installBtn}>
                        <Download size={20} />
                        Install App
                    </button>
                )}
            </div>
        </div>
    );
}

const styles = {
    overlay: {
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 10000,
        display: 'flex',
        justifyContent: 'center',
        padding: '16px',
        animation: 'slideUp 0.4s ease',
    },
    card: {
        background: 'linear-gradient(135deg, #3B0764, #5B21B6)',
        borderRadius: '20px',
        padding: '24px',
        maxWidth: '400px',
        width: '100%',
        position: 'relative',
        boxShadow: '0 -4px 30px rgba(107, 33, 168, 0.4)',
        color: '#fff',
    },
    closeBtn: {
        position: 'absolute',
        top: '12px',
        right: '12px',
        background: 'rgba(255,255,255,0.15)',
        border: 'none',
        borderRadius: '50%',
        width: '32px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: '#fff',
    },
    iconRow: {
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '12px',
    },
    icon: {
        width: '64px',
        height: '64px',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
    },
    title: {
        textAlign: 'center',
        fontSize: '20px',
        fontWeight: '700',
        marginBottom: '6px',
        fontFamily: "'Outfit', sans-serif",
    },
    subtitle: {
        textAlign: 'center',
        fontSize: '14px',
        opacity: 0.85,
        marginBottom: '20px',
        lineHeight: 1.4,
        fontFamily: "'Outfit', sans-serif",
    },
    installBtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: '100%',
        padding: '14px',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #D4A843, #B8860B)',
        color: '#1A0533',
        fontSize: '16px',
        fontWeight: '700',
        border: 'none',
        cursor: 'pointer',
        fontFamily: "'Outfit', sans-serif",
    },
    iosInstructions: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    step: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '14px',
        fontFamily: "'Outfit', sans-serif",
    },
    stepNum: {
        width: '26px',
        height: '26px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '13px',
        fontWeight: '700',
        flexShrink: 0,
    },
};
