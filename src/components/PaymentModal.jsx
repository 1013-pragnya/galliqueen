import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, CreditCard, CheckCircle, Loader } from 'lucide-react';

export default function PaymentModal({ amount = 3, purpose = 'subscription', onSuccess, onClose }) {
    const { t } = useLanguage();
    const [step, setStep] = useState('input'); // input | confirm | processing | success | failed
    const [upiId, setUpiId] = useState('');
    const [error, setError] = useState('');

    const handlePay = () => {
        if (!upiId.includes('@')) {
            setError('Enter a valid UPI ID (e.g. name@upi)');
            return;
        }
        setError('');
        setStep('confirm');
    };

    const handleConfirm = () => {
        setStep('processing');
        // Simulate payment processing
        setTimeout(() => {
            setStep('success');
            setTimeout(() => {
                onSuccess?.();
            }, 2000);
        }, 2500);
    };

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
        }}>
            {/* Backdrop */}
            <div
                onClick={step === 'input' ? onClose : undefined}
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(4px)',
                }}
            />

            {/* Modal */}
            <div className="glass-panel" style={{
                position: 'relative',
                width: '100%',
                maxWidth: 420,
                borderRadius: '32px 32px 0 0',
                padding: '32px 24px',
                animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: '0 -10px 40px rgba(0,0,0,0.1)'
            }}>
                {/* Close button */}
                {step === 'input' && (
                    <button
                        onClick={onClose}
                        style={{
                            position: 'absolute',
                            top: 16,
                            right: 16,
                            background: 'var(--purple-50)',
                            border: 'none',
                            borderRadius: '50%',
                            width: 36,
                            height: 36,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                        }}
                    >
                        <X size={18} color="var(--purple-700)" />
                    </button>
                )}

                {/* Step: Input UPI */}
                {step === 'input' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{
                                width: 64, height: 64, borderRadius: 'var(--radius-lg)',
                                background: 'var(--accent-gradient)', display: 'flex',
                                alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px',
                            }}>
                                <CreditCard size={32} color="white" />
                            </div>
                            <h3>{purpose === 'checkout' ? 'Order Payment' : t('paymentTitle')}</h3>
                            <p className="text-sm text-muted" style={{ marginTop: 4 }}>
                                {purpose === 'checkout' ? 'Pay to complete your order securely' : t('subscriptionDesc')}
                            </p>
                        </div>

                        <div style={{
                            background: 'var(--purple-50)',
                            borderRadius: 'var(--radius-md)',
                            padding: 16,
                            textAlign: 'center',
                        }}>
                            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Amount</span>
                            <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--purple-700)' }}>
                                ₹{amount}
                            </div>
                            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{purpose === 'checkout' ? 'one-time payment' : 'per month'}</span>
                        </div>

                        <div className="input-group">
                            <label>{t('enterUpiId')}</label>
                            <input
                                className="input"
                                type="text"
                                placeholder={t('upiPlaceholder')}
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                style={{ fontSize: 18, fontWeight: 600, letterSpacing: 0.5 }}
                            />
                        </div>

                        {error && (
                            <p style={{ color: 'var(--error)', fontSize: 13, textAlign: 'center' }}>{error}</p>
                        )}

                        <button className="btn btn-primary" onClick={handlePay}>
                            {t('payAmount')} ₹{amount}
                        </button>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, opacity: 0.5 }}>
                            {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                                <span key={app} style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{app}</span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step: Confirm */}
                {step === 'confirm' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, textAlign: 'center' }}>
                        <h3>{t('confirmPayment')}</h3>

                        <div style={{
                            background: 'var(--purple-50)',
                            borderRadius: 'var(--radius-md)',
                            padding: 20,
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                                <span className="text-muted">UPI ID</span>
                                <span style={{ fontWeight: 600 }}>{upiId}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                                <span className="text-muted">Amount</span>
                                <span style={{ fontWeight: 700, color: 'var(--purple-700)' }}>₹{amount}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span className="text-muted">{purpose === 'checkout' ? 'Type' : 'Plan'}</span>
                                <span style={{ fontWeight: 600 }}>{purpose === 'checkout' ? 'Order' : 'Monthly'}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: 12 }}>
                            <button
                                className="btn btn-outline"
                                onClick={() => setStep('input')}
                                style={{ flex: 1 }}
                            >
                                {t('back')}
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={handleConfirm}
                                style={{ flex: 2 }}
                            >
                                {t('confirmPayment')}
                            </button>
                        </div>
                    </div>
                )}

                {/* Step: Processing */}
                {step === 'processing' && (
                    <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        gap: 16, padding: '40px 0', textAlign: 'center',
                    }}>
                        <div className="animate-float" style={{
                            width: 80, height: 80, borderRadius: '50%',
                            background: 'var(--accent-gradient-light)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <Loader size={40} color="var(--purple-700)" className="animate-spin" />
                        </div>
                        <h3>{t('paymentProcessing')}</h3>
                        <p className="text-sm text-muted">Please wait, do not close this screen</p>
                    </div>
                )}

                {/* Step: Success */}
                {step === 'success' && (
                    <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center',
                        gap: 16, padding: '40px 0', textAlign: 'center',
                    }}>
                        <div style={{
                            width: 80, height: 80, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #059669, #10B981)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            animation: 'scaleIn 0.4s ease',
                        }}>
                            <CheckCircle size={48} color="white" />
                        </div>
                        <h3 style={{ color: '#059669' }}>{t('paymentSuccess')}</h3>
                        <p className="text-sm text-muted">{purpose === 'checkout' ? 'Order placed successfully' : t('subscriptionActivated')}</p>
                        <div style={{
                            background: '#ECFDF5', borderRadius: 'var(--radius-md)',
                            padding: 16, width: '100%',
                        }}>
                            <p style={{ fontSize: 13, color: '#059669', fontWeight: 600 }}>
                                ₹{amount} paid via {upiId}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes scaleIn {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
