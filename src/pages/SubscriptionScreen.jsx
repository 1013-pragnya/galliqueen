import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import PaymentModal from '../components/PaymentModal';
import { Crown, Check, Sparkles } from 'lucide-react';

export default function SubscriptionScreen({ onBack }) {
    const { getTrialDaysRemaining, isTrialActive, currentUser, subscription, activateSubscription } = useApp();
    const { t } = useLanguage();
    const [showPayment, setShowPayment] = useState(false);
    const [isActivating, setIsActivating] = useState(false);

    const daysLeft = getTrialDaysRemaining();
    const trial = isTrialActive();


    const handlePaymentSuccess = async () => {
        setIsActivating(true);
        await activateSubscription();
        setIsActivating(false);
        setShowPayment(false);
    };

    const features = [
        t('unlimitedProducts'),
        t('visibleToCustomers'),
        t('orderManagement'),
        t('businessAnalytics'),
        t('verified') + ' badge',
        t('helpSupport'),
    ];

    return (
        <div className="page">
            <Header title={`${t('subscription')} 👑`} onBack={onBack} />

            {/* Status Card */}
            <div className="card card-elevated animate-scale-in" style={{
                background: 'var(--accent-gradient)',
                textAlign: 'center',
                padding: 32,
                marginBottom: 24,
            }}>
                <div style={{ marginBottom: 16 }}>
                    <Crown size={48} color={subscription.status === 'EXPIRED' ? '#9CA3AF' : '#D4A843'} />
                </div>
                {subscription.status === 'FREE' ? (
                    <>
                        <h3 style={{ color: 'white' }}>{t('trialActive')} ✨</h3>
                        <div style={{
                            marginTop: 16,
                            background: 'rgba(255,255,255,0.15)',
                            borderRadius: 'var(--radius-lg)',
                            padding: 16,
                        }}>
                            <p style={{ color: '#D4A843', fontSize: 48, fontWeight: 800, lineHeight: 1 }}>
                                {daysLeft}
                            </p>
                            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 }}>
                                {t('daysRemaining')}
                            </p>
                        </div>
                    </>
                ) : subscription.status === 'PAID' ? (
                    <>
                        <h3 style={{ color: 'white' }}>{t('subscriptionActivated')} ✅</h3>
                        <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: 8, fontSize: 14 }}>
                            You're all set! Keep growing your business.
                        </p>
                        <p style={{ color: 'var(--gold-500)', marginTop: 8, fontSize: 12, fontWeight: 600 }}>
                            Expires: {subscription.expiryDate ? subscription.expiryDate.toLocaleDateString() : ''}
                        </p>
                    </>
                ) : (
                    <>
                        <h3 style={{ color: 'white' }}>{t('trialExpired')}</h3>
                        <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: 8, fontSize: 14 }}>
                            Your free trial ended. Please subscribe ₹29/month
                        </p>
                    </>
                )}
            </div>

            {/* Pricing */}
            <div className="card animate-slide-up" style={{ textAlign: 'center', marginBottom: 24 }}>
                <Sparkles size={24} color="var(--gold-500)" style={{ margin: '0 auto 12px' }} />
                <h4>GalliQueen Seller Plan</h4>
                <div style={{ margin: '16px 0' }}>
                    <p style={{ fontSize: 12, color: 'var(--text-tertiary)', textDecoration: 'line-through' }}>
                        ₹99/month
                    </p>
                    <p style={{ fontSize: 40, fontWeight: 800, color: 'var(--purple-700)' }}>
                        ₹29<span style={{ fontSize: 16, fontWeight: 500 }}>/month</span>
                    </p>
                    <p style={{ fontSize: 13, color: 'var(--gold-600)', fontWeight: 600 }}>
                        {t('firstThreeMonthsFree')}
                    </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left', margin: '20px 0' }}>
                    {features.map((feature, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                                width: 24, height: 24, borderRadius: '50%',
                                background: 'var(--success-bg)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Check size={14} color="var(--success)" />
                            </div>
                            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{feature}</span>
                        </div>
                    ))}
                </div>

                {subscription.status !== 'PAID' && (
                    <button
                        className="btn btn-primary"
                        style={{ marginTop: 8 }}
                        onClick={() => setShowPayment(true)}
                        disabled={isActivating}
                    >
                        {isActivating ? 'Activating...' : t('payNow')}
                    </button>
                )}
            </div>

            <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-tertiary)' }}>
                Cancel anytime. No hidden charges.
            </p>

            {/* UPI Payment Modal */}
            {showPayment && (
                <PaymentModal
                    amount={29}
                    onSuccess={handlePaymentSuccess}
                    onClose={() => setShowPayment(false)}
                />
            )}
        </div>
    );
}
