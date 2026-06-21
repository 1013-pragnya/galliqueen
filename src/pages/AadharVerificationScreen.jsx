import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, CheckCircle2, ArrowRight, KeyRound } from 'lucide-react';

export default function AadharVerificationScreen({ onComplete }) {
    const { verifyAadhar } = useApp();
    const [step, setStep] = useState(1); // 1: Enter Aadhar, 2: Enter OTP, 3: Success
    const [aadharNumber, setAadharNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const formatAadhar = (val) => {
        const cleaned = val.replace(/\D/g, '').substring(0, 12);
        let formatted = cleaned;
        if (cleaned.length > 4) formatted = cleaned.slice(0, 4) + ' ' + cleaned.slice(4);
        if (cleaned.length > 8) formatted = formatted.slice(0, 9) + ' ' + cleaned.slice(8);
        return formatted;
    };

    const handleAadharChange = (e) => {
        setAadharNumber(formatAadhar(e.target.value));
        setError('');
    };

    const handleSendOtp = () => {
        if (aadharNumber.replace(/\s/g, '').length !== 12) {
            setError('Please enter a valid 12-digit Aadhar number.');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 1500);
    };

    const handleVerifyOtp = async () => {
        if (otp.length !== 6) {
            setError('Please enter a valid 6-digit OTP.');
            return;
        }
        if (otp !== '123456') {
            setError('Invalid OTP. Please enter 123456.');
            return;
        }

        setLoading(true);
        const success = await verifyAadhar(aadharNumber.replace(/\s/g, ''), otp);
        setLoading(false);

        if (success) {
            setStep(3);
            setTimeout(() => {
                if (onComplete) onComplete();
            }, 2000);
        } else {
            setError('Verification failed. Please try again.');
        }
    };

    return (
        <div style={{
            background: '#FDFBF7', // Matches the warm cream background in the image
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100dvh',
            paddingTop: '64px', // More space at the top
            fontFamily: 'var(--font-family)'
        }}>
            <div className="animate-slide-up" style={{ textAlign: 'center', marginBottom: 40, padding: '0 24px' }}>
                <div style={{
                    width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED 0%, #9D174D 100%)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: '0 8px 24px rgba(157, 23, 77, 0.2)'
                }}>
                    <ShieldCheck size={36} color="white" strokeWidth={1.5} />
                </div>
                <h2 style={{ color: '#0F0524', fontSize: 32, fontWeight: 800, letterSpacing: '-0.5px' }}>Seller KYC</h2>
                <p style={{ marginTop: 12, color: '#4A3E6B', fontSize: 16, lineHeight: 1.5, padding: '0 8px' }}>
                    To maintain a trusted community, please verify your identity using your Aadhar card.
                </p>
            </div>

            <div className="animate-slide-up" style={{
                flex: 1,
                background: '#FFFFFF',
                borderTopLeftRadius: 32, // Matches the bottom sheet style
                borderTopRightRadius: 32,
                padding: '32px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 28,
                boxShadow: '0 -4px 24px rgba(0, 0, 0, 0.02)', // Subtle shadow upwards
                animationDelay: '0.2s',
                animationFillMode: 'both',
            }}>
                {step === 1 && (
                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <label style={{ fontSize: 15, fontWeight: 600, color: '#4A3E6B' }}>Aadhaar Number</label>
                            <input
                                type="text"
                                inputMode="numeric"
                                placeholder="Enter 12-digit Aadhaar Number"
                                value={aadharNumber}
                                onChange={handleAadharChange}
                                maxLength={14}
                                style={{
                                    textAlign: 'center',
                                    letterSpacing: 1,
                                    fontSize: 16,
                                    fontWeight: 500,
                                    background: '#F8F6FC', // Matches input background
                                    border: '1px solid transparent',
                                    outline: 'none',
                                    padding: '20px',
                                    borderRadius: '16px',
                                    color: '#4A3E6B',
                                    transition: 'all 0.2s ease',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#E0D4F5';
                                    e.target.style.background = '#FFFFFF';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'transparent';
                                    e.target.style.background = '#F8F6FC';
                                }}
                            />
                            {error && <p style={{ color: '#DC2626', fontSize: 13, marginTop: 4 }}>{error}</p>}
                        </div>

                        <div style={{ marginTop: 'auto', paddingTop: 32 }}>
                            <button className="btn btn-primary" onClick={handleSendOtp} disabled={loading} style={{ width: '100%', height: 56, fontSize: 16, borderRadius: 16, background: 'linear-gradient(135deg, #7C3AED 0%, #9D174D 100%)', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, color: 'white', fontWeight: 600, border: 'none' }}>
                                {loading ? 'Verifying Aadhaar...' : 'Verify Aadhaar'}
                                {!loading && <ArrowRight size={20} />}
                            </button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ textAlign: 'center', marginBottom: 24 }}>
                            <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#F5F3FF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                                <KeyRound size={28} color="#7C3AED" strokeWidth={1.5} />
                            </div>
                            <p style={{ color: '#6E5D87', fontSize: 14, lineHeight: 1.5, fontWeight: 500 }}>
                                Verification code sent to your registered mobile number.
                            </p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <input
                                type="text"
                                inputMode="numeric"
                                placeholder="------"
                                value={otp}
                                onChange={(e) => {
                                    setOtp(e.target.value.replace(/\D/g, '').substring(0, 6));
                                    setError('');
                                }}
                                maxLength={6}
                                style={{
                                    textAlign: 'center',
                                    letterSpacing: 12,
                                    fontSize: 28,
                                    fontWeight: 700,
                                    background: '#F8F6FC',
                                    border: '1px solid transparent',
                                    outline: 'none',
                                    padding: '16px',
                                    borderRadius: '16px',
                                    color: '#0F0524',
                                    transition: 'all 0.2s ease',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#E0D4F5';
                                    e.target.style.background = '#FFFFFF';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'transparent';
                                    e.target.style.background = '#F8F6FC';
                                }}
                            />
                            {error && <p style={{ color: '#DC2626', fontSize: 13, marginTop: 4, textAlign: 'center' }}>{error}</p>}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 'auto', paddingTop: 32 }}>
                            <button className="btn" onClick={handleVerifyOtp} disabled={loading || otp.length !== 6} style={{ width: '100%', height: 56, fontSize: 16, borderRadius: 16, background: 'linear-gradient(135deg, #D4A843 0%, #B8860B 100%)', color: '#1A0533', fontWeight: 600, border: 'none', cursor: (loading || otp.length !== 6) ? 'not-allowed' : 'pointer', opacity: (loading || otp.length !== 6) ? 0.7 : 1 }}>
                                {loading ? 'Verifying...' : 'Verify OTP'}
                            </button>
                            <button onClick={() => setStep(1)} disabled={loading} style={{ background: 'transparent', color: '#7C3AED', border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer', padding: '8px' }}>
                                Change Aadhaar Number
                            </button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div style={{ textAlign: 'center', padding: '40px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, height: '100%', justifyContent: 'center' }}>
                        <div style={{ width: 88, height: 88, borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)' }} className="animate-pop-in">
                            <CheckCircle2 size={56} color="white" strokeWidth={2} />
                        </div>
                        <h3 style={{ color: '#0F0524', fontSize: 24, fontWeight: 800, marginTop: 8 }}>Verification Successful</h3>
                        <p style={{ color: '#4A3E6B', fontSize: 16, lineHeight: 1.5 }}>Your identity has been verified. Welcome to the GalliQueen Seller Community!</p>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 32 }}>
                            <div className="animate-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: '#7C3AED' }} />
                            <div className="animate-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: '#7C3AED', animationDelay: '0.2s' }} />
                            <div className="animate-pulse" style={{ width: 8, height: 8, borderRadius: '50%', background: '#7C3AED', animationDelay: '0.4s' }} />
                        </div>
                    </div>
                )}
            </div>

            <div className="animate-fade-in" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 8,
                marginTop: 24,
                marginBottom: 16,
                color: '#8B7AA3',
                fontSize: 13,
                fontWeight: 500,
                animationDelay: '0.4s',
                animationFillMode: 'both',
            }}>
                <ShieldCheck size={16} />
                <span>Your data is securely encrypted and verified.</span>
            </div>
        </div>
    );
}
