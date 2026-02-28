import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import Logo from '../components/Logo';
import { Phone, ArrowRight, Shield, Lock } from 'lucide-react';

export default function LoginScreen({ onLoginSuccess }) {
    const { sendOtp, verifyOtp, otpSent } = useApp();
    const { t } = useLanguage();
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendOtp = async () => {
        if (phone.length < 10) {
            setError(t('invalidPhone'));
            return;
        }
        setError('');
        setLoading(true);
        try {
            await sendOtp(phone);
        } catch (err) {
            setError(err.message || t('invalidPhone'));
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (otp.length !== 6) {
            setError(t('invalidOtp'));
            return;
        }
        setError('');
        setLoading(true);
        try {
            const success = await verifyOtp(otp);
            if (success) {
                onLoginSuccess?.();
            } else {
                setError(t('invalidOtpRetry'));
            }
        } catch (err) {
            setError(err.message || t('invalidOtpRetry'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-full" style={{
            background: 'var(--cream)',
            display: 'flex',
            flexDirection: 'column',
            padding: '48px 24px 32px',
        }}>
            <div style={{ textAlign: 'center', marginBottom: 32 }} className="animate-slide-up">
                <Logo size={100} showText={true} />
            </div>

            <div id="recaptcha-container"></div>

            <div className="card card-elevated animate-slide-up" style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                padding: 24,
                animationDelay: '0.2s',
                animationFillMode: 'both',
            }}>
                <div style={{ textAlign: 'center' }}>
                    <h3 style={{ color: 'var(--text-primary)', marginBottom: 4 }}>
                        {otpSent ? `🔐 ${t('enterOtp')}` : `📱 ${t('loginTitle')}`}
                    </h3>
                    <p className="text-sm text-muted">
                        {otpSent
                            ? `${t('otpSentTo')} +91 ${phone}`
                            : t('loginSubtitle')}
                    </p>
                </div>

                {!otpSent ? (
                    <>
                        <div className="input-group">
                            <label>{t('phoneLabel')}</label>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                background: 'var(--bg-input)',
                                borderRadius: 'var(--radius-md)',
                                padding: '0 16px',
                                border: '2px solid transparent',
                            }}>
                                <span style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-secondary)' }}>+91</span>
                                <input
                                    style={{ background: 'transparent', padding: '14px 0', flex: 1, fontSize: 22, fontWeight: 600, letterSpacing: 2, border: 'none', outline: 'none' }}
                                    type="tel"
                                    maxLength={10}
                                    placeholder={t('phonePlaceholder')}
                                    value={phone}
                                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                                />
                                <Phone size={20} color="var(--text-tertiary)" />
                            </div>
                        </div>
                        <button className="btn btn-primary" onClick={handleSendOtp} disabled={loading}>
                            {loading ? t('sending') : t('getOtp')}
                            {!loading && <ArrowRight size={20} />}
                        </button>
                    </>
                ) : (
                    <>
                        <div className="input-group">
                            <label>{t('otpTitle')}</label>
                            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                                {[0, 1, 2, 3, 4, 5].map(i => (
                                    <input
                                        key={i}
                                        className="input"
                                        style={{
                                            width: 44,
                                            height: 52,
                                            textAlign: 'center',
                                            fontSize: 22,
                                            fontWeight: 700,
                                            borderRadius: 'var(--radius-md)',
                                            border: `2px solid ${otp[i] ? 'var(--purple-500)' : 'transparent'}`,
                                            padding: 0
                                        }}
                                        type="text"
                                        maxLength={1}
                                        value={otp[i] || ''}
                                        onChange={e => {
                                            const val = e.target.value.replace(/\D/g, '');
                                            const newOtp = otp.split('');
                                            newOtp[i] = val;
                                            setOtp(newOtp.join(''));
                                            if (val && e.target.nextElementSibling) {
                                                e.target.nextElementSibling.focus();
                                            }
                                        }}
                                        onKeyDown={e => {
                                            if (e.key === 'Backspace' && !otp[i] && e.target.previousElementSibling) {
                                                e.target.previousElementSibling.focus();
                                            }
                                            // Handle fast pasting
                                            if (e.ctrlKey && e.key === 'v') {
                                                // Let the onChange handle it
                                            }
                                        }}
                                        onPaste={e => {
                                            e.preventDefault();
                                            const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                                            if (pastedData) {
                                                setOtp(pastedData);
                                            }
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        <button className="btn btn-primary" onClick={handleVerifyOtp} disabled={loading}>
                            {loading ? t('verifying') : t('verifyAndContinue')}
                            {!loading && <ArrowRight size={20} />}
                        </button>

                        <button
                            className="btn btn-outline btn-sm"
                            style={{ width: 'auto', alignSelf: 'center' }}
                            onClick={() => handleSendOtp()}
                        >
                            {t('resendOtp')}
                        </button>
                    </>
                )}

                {error && (
                    <p style={{ color: 'var(--error)', fontSize: 14, textAlign: 'center' }}>{error}</p>
                )}
            </div>

            <div className="animate-fade-in" style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 24,
                marginTop: 24,
                animationDelay: '0.5s',
                animationFillMode: 'both',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-tertiary)', fontSize: 12 }}>
                    <Shield size={14} />
                    <span>{t('safeSecure')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-tertiary)', fontSize: 12 }}>
                    <Lock size={14} />
                    <span>{t('womenOnly')}</span>
                </div>
            </div>

            {error && error.includes('configuration-not-found') ? (
                <button
                    className="btn btn-gold"
                    style={{ marginTop: 24, alignSelf: 'center' }}
                    onClick={() => onLoginSuccess?.()}
                >
                    Enter Demo Mode (Bypass Firebase)
                </button>
            ) : (
                <p style={{
                    textAlign: 'center',
                    fontSize: 11,
                    color: 'var(--text-tertiary)',
                    marginTop: 12,
                    opacity: 0.8,
                    cursor: 'pointer'
                }} onClick={() => onLoginSuccess?.()}>
                    {t('demoHint')}
                </p>
            )}
        </div>
    );
}
