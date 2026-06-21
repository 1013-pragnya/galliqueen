import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import Logo from '../components/Logo';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield, User, Store, Phone, CheckCircle2 } from 'lucide-react';

export default function LoginScreen({ onLoginSuccess }) {
    const { login, register, registerSeller, loginSeller, completeSellerLogin, sendPhoneOtp, verifyPhoneOtp } = useApp();
    const { t } = useLanguage();
    
    // States: 'buyer_login' | 'buyer_signup' | 'seller_login' | 'seller_signup' | 'seller_otp' | 'seller_success'
    const [view, setView] = useState('buyer_login');
    
    // Form fields
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [shopName, setShopName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [tempUid, setTempUid] = useState('');
    
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Form handlers
    const handleBuyerLogin = async () => {
        if (!email.trim()) {
            setError(t('invalidEmail'));
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setError(t('invalidEmail'));
            return;
        }
        if (!password) {
            setError(t('passwordRequired'));
            return;
        }

        setError('');
        setLoading(true);
        try {
            await login(email, password);
            onLoginSuccess?.();
        } catch (err) {
            setError(err.message || 'Authentication failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleBuyerSignup = async () => {
        if (!email.trim()) {
            setError(t('invalidEmail'));
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setError(t('invalidEmail'));
            return;
        }
        if (!password || password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setError('');
        setLoading(true);
        try {
            await register(email, password);
            onLoginSuccess?.();
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSellerLogin = async () => {
        if (!email.trim()) {
            setError('Email address is required.');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setError('Please enter a valid email address.');
            return;
        }
        if (!password) {
            setError('Password is required.');
            return;
        }

        setError('');
        setLoading(true);
        try {
            await loginSeller(email, password);
            onLoginSuccess?.();
        } catch (err) {
            setError(err.message || 'Seller login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleSellerSignupSubmit = async () => {
        if (!fullName.trim()) {
            setError('Full Name is required.');
            return;
        }
        if (!shopName.trim()) {
            setError('Business / Shop Name is required.');
            return;
        }
        if (!email.trim()) {
            setError('Email Address is required.');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setError('Please enter a valid email address.');
            return;
        }
        const cleanMobile = mobileNumber.replace(/\D/g, '');
        if (cleanMobile.length !== 10) {
            setError('Please enter a valid 10-digit mobile number.');
            return;
        }
        if (!password || password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setError('');
        setLoading(true);
        try {
            const uid = await registerSeller(fullName, shopName, email, mobileNumber, password);
            setTempUid(uid);

            // Send verification code
            await sendPhoneOtp(`+91${cleanMobile}`, 'recaptcha-container');
            setView('seller_otp');
        } catch (err) {
            setError(err.message || 'Failed to create seller profile. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifySellerOtp = async () => {
        if (otp.length !== 6) {
            setError('Please enter a valid 6-digit OTP.');
            return;
        }

        setError('');
        setLoading(true);
        try {
            await verifyPhoneOtp(otp);
            setView('seller_success');
        } catch (err) {
            setError(err.message || 'Invalid OTP. Please enter 123456.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-full" style={{
            background: 'var(--cream)',
            display: 'flex',
            flexDirection: 'column',
            padding: '32px 24px 24px',
            minHeight: '100dvh',
        }}>
            <div style={{ textAlign: 'center', marginBottom: 24 }} className="animate-slide-up">
                <Logo size={80} showText={true} />
            </div>

            <div className="card card-elevated animate-slide-up" style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                padding: 24,
                animationDelay: '0.2s',
                animationFillMode: 'both',
            }}>
                
                {/* ── BUYER LOGIN VIEW ── */}
                {view === 'buyer_login' && (
                    <>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--text-primary)', marginBottom: 4 }}>✉️ {t('loginTitle')}</h3>
                            <p className="text-sm text-muted">{t('loginSubtitle')}</p>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>{t('emailLabel')}</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Mail size={20} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '14px 0', flex: 1, fontSize: 16, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type="email" placeholder={t('emailPlaceholder')} value={email} onChange={e => setEmail(e.target.value)} />
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>{t('passwordLabel')}</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Lock size={20} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '14px 0', flex: 1, fontSize: 16, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type={showPassword ? "text" : "password"} placeholder={t('passwordPlaceholder')} value={password} onChange={e => setPassword(e.target.value)} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                    {showPassword ? <EyeOff size={20} color="var(--text-tertiary)" /> : <Eye size={20} color="var(--text-tertiary)" />}
                                </button>
                            </div>
                        </div>

                        <div style={{ alignSelf: 'flex-end', marginTop: -8 }}>
                            <span onClick={() => alert('Demo Reset: Sign up again to reset.')} style={{ color: 'var(--purple-600)', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
                                {t('forgotPassword')}
                            </span>
                        </div>

                        <button className="btn btn-primary" onClick={handleBuyerLogin} disabled={loading} style={{ marginTop: 8 }}>
                            {loading ? t('loading') : t('loginBtn')}
                            {!loading && <ArrowRight size={20} />}
                        </button>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', marginTop: 12 }}>
                            <span onClick={() => { setView('buyer_signup'); setError(''); }} style={{ color: 'var(--purple-600)', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                                {t('noAccount')}
                            </span>
                            <div style={{ width: '100%', height: 1, background: 'var(--border-color)', margin: '8px 0' }} />
                            <span onClick={() => { setView('seller_login'); setError(''); setEmail(''); setPassword(''); }} style={{ color: 'var(--pink-600)', fontWeight: 700, cursor: 'pointer', fontSize: 15 }}>
                                👩‍💼 Are you a seller? Seller Portal
                            </span>
                        </div>
                    </>
                )}

                {/* ── BUYER SIGNUP VIEW ── */}
                {view === 'buyer_signup' && (
                    <>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--text-primary)', marginBottom: 4 }}>✉️ {t('signUpTitle')}</h3>
                            <p className="text-sm text-muted">{t('signUpSubtitle')}</p>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>{t('emailLabel')}</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Mail size={20} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '14px 0', flex: 1, fontSize: 16, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type="email" placeholder={t('emailPlaceholder')} value={email} onChange={e => setEmail(e.target.value)} />
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>{t('passwordLabel')}</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Lock size={20} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '14px 0', flex: 1, fontSize: 16, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type={showPassword ? "text" : "password"} placeholder={t('passwordPlaceholder')} value={password} onChange={e => setPassword(e.target.value)} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                    {showPassword ? <EyeOff size={20} color="var(--text-tertiary)" /> : <Eye size={20} color="var(--text-tertiary)" />}
                                </button>
                            </div>
                        </div>

                        <button className="btn btn-primary" onClick={handleBuyerSignup} disabled={loading} style={{ marginTop: 8 }}>
                            {loading ? t('loading') : t('signUpBtn')}
                            {!loading && <ArrowRight size={20} />}
                        </button>

                        <div style={{ textAlign: 'center', marginTop: 12 }}>
                            <span onClick={() => { setView('buyer_login'); setError(''); }} style={{ color: 'var(--purple-600)', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                                {t('haveAccount')}
                            </span>
                        </div>
                    </>
                )}

                {/* ── SELLER LOGIN VIEW ── */}
                {view === 'seller_login' && (
                    <>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--pink-600)', marginBottom: 4 }}>👩‍💼 Seller Login</h3>
                            <p className="text-sm text-muted">Access your GalliQueen seller dashboard</p>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>Email Address</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Mail size={20} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '14px 0', flex: 1, fontSize: 16, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} />
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <label style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)' }}>Password</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Lock size={20} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '14px 0', flex: 1, fontSize: 16, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                    {showPassword ? <EyeOff size={20} color="var(--text-tertiary)" /> : <Eye size={20} color="var(--text-tertiary)" />}
                                </button>
                            </div>
                        </div>

                        <div style={{ alignSelf: 'flex-end', marginTop: -8 }}>
                            <span onClick={() => alert('Forgot Password: Password reset instructions sent if configured.')} style={{ color: 'var(--purple-600)', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
                                Forgot Password?
                            </span>
                        </div>

                        <button className="btn btn-primary" onClick={handleSellerLogin} disabled={loading} style={{ marginTop: 8, background: 'var(--accent-gradient)' }}>
                            {loading ? 'Logging in...' : 'Login →'}
                        </button>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', marginTop: 12 }}>
                            <span onClick={() => { setView('seller_signup'); setError(''); setEmail(''); setPassword(''); }} style={{ color: 'var(--purple-600)', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                                New seller? Create account
                            </span>
                            <div style={{ width: '100%', height: 1, background: 'var(--border-color)', margin: '8px 0' }} />
                            <span onClick={() => { setView('buyer_login'); setError(''); setEmail(''); setPassword(''); }} style={{ color: 'var(--text-secondary)', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                                Back to Customer Portal
                            </span>
                        </div>
                    </>
                )}

                {/* ── SELLER SIGNUP VIEW ── */}
                {view === 'seller_signup' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: '68vh', overflowY: 'auto', paddingRight: 4 }}>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--pink-600)', marginBottom: 4 }}>Become a GalliQueen Seller</h3>
                            <p className="text-sm text-muted">Create your seller account and grow your business with us.</p>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Full Name</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <User size={18} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '10px 0', flex: 1, fontSize: 15, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type="text" placeholder="Enter your full name" value={fullName} onChange={e => setFullName(e.target.value)} />
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Shop / Business Name</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Store size={18} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '10px 0', flex: 1, fontSize: 15, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type="text" placeholder="Enter your shop name" value={shopName} onChange={e => setShopName(e.target.value)} />
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Email Address</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Mail size={18} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '10px 0', flex: 1, fontSize: 15, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} />
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Mobile Number</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Phone size={18} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '10px 0', flex: 1, fontSize: 15, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type="tel" placeholder="Enter mobile number" value={mobileNumber} onChange={e => setMobileNumber(e.target.value.replace(/\D/g, '').substring(0, 10))} />
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Password</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Lock size={18} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '10px 0', flex: 1, fontSize: 15, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type={showPassword ? "text" : "password"} placeholder="Create password" value={password} onChange={e => setPassword(e.target.value)} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                    {showPassword ? <EyeOff size={16} color="var(--text-tertiary)" /> : <Eye size={16} color="var(--text-tertiary)" />}
                                </button>
                            </div>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>Confirm Password</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-input)', borderRadius: 'var(--radius-md)', padding: '0 16px', border: '2px solid transparent' }}>
                                <Lock size={18} color="var(--text-tertiary)" />
                                <input style={{ background: 'transparent', padding: '10px 0', flex: 1, fontSize: 15, border: 'none', outline: 'none', color: 'var(--text-primary)' }} type={showConfirmPassword ? "text" : "password"} placeholder="Confirm password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                                    {showConfirmPassword ? <EyeOff size={16} color="var(--text-tertiary)" /> : <Eye size={16} color="var(--text-tertiary)" />}
                                </button>
                            </div>
                        </div>

                        <button className="btn btn-primary" onClick={handleSellerSignupSubmit} disabled={loading} style={{ marginTop: 12, background: 'var(--accent-gradient)' }}>
                            {loading ? 'Creating Account...' : 'Create Seller Account →'}
                        </button>

                        <div style={{ textAlign: 'center', marginTop: 8 }}>
                            <span onClick={() => { setView('seller_login'); setError(''); }} style={{ color: 'var(--purple-600)', fontWeight: 600, cursor: 'pointer', fontSize: 14 }}>
                                Already a seller? Login
                            </span>
                        </div>
                    </div>
                )}

                {/* ── SELLER MOBILE OTP VIEW ── */}
                {view === 'seller_otp' && (
                    <>
                        <div style={{ textAlign: 'center' }}>
                            <h3 style={{ color: 'var(--pink-600)', marginBottom: 4 }}>Verify Mobile Number</h3>
                            <p className="text-sm text-muted">Enter the OTP sent to your mobile number.</p>
                        </div>

                        <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center', marginTop: 16 }}>
                            <input
                                type="text"
                                inputMode="numeric"
                                placeholder="------"
                                value={otp}
                                onChange={e => { setOtp(e.target.value.replace(/\D/g, '').substring(0, 6)); setError(''); }}
                                maxLength={6}
                                style={{
                                    textAlign: 'center',
                                    letterSpacing: 12,
                                    fontSize: 28,
                                    fontWeight: 700,
                                    background: 'var(--bg-input)',
                                    border: '1px solid transparent',
                                    outline: 'none',
                                    padding: '16px',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--text-primary)',
                                    width: '100%',
                                }}
                            />
                        </div>

                        <button className="btn btn-primary" onClick={handleVerifySellerOtp} disabled={loading} style={{ marginTop: 16, background: 'var(--accent-gradient)' }}>
                            {loading ? 'Verifying...' : 'Verify'}
                        </button>

                        <button className="btn btn-outline btn-sm" style={{ width: 'auto', alignSelf: 'center', marginTop: 8 }} onClick={() => setView('seller_signup')}>
                            Back to Sign Up
                        </button>
                    </>
                )}

                {/* ── SELLER REGISTRATION SUCCESS VIEW ── */}
                {view === 'seller_success' && (
                    <div style={{ textAlign: 'center', padding: '16px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, justifyContent: 'center', height: '100%' }}>
                        <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)' }} className="animate-pop-in">
                            <CheckCircle2 size={44} color="white" strokeWidth={2.5} />
                        </div>
                        
                        <h3 style={{ color: 'var(--text-primary)', fontSize: 22, fontWeight: 800, marginTop: 8 }}>
                            Seller account created successfully
                        </h3>
                        
                        <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6, padding: '0 8px' }}>
                            Our team will review your details. You can start adding your products after approval.
                        </p>

                        <button className="btn btn-primary" onClick={() => { completeSellerLogin(tempUid, email, fullName); onLoginSuccess?.(); }} style={{ width: '100%', marginTop: 24, background: 'var(--accent-gradient)' }}>
                            Continue to Seller Dashboard
                        </button>
                    </div>
                )}

                {error && (
                    <p style={{ color: 'var(--error)', fontSize: 14, textAlign: 'center', marginTop: 8 }}>{error}</p>
                )}
            </div>

            {/* Recaptcha Container for Firebase Phone Auth */}
            <div id="recaptcha-container" style={{ display: 'none' }}></div>

            {/* Footer security badges (show only on login pages) */}
            {(view === 'buyer_login' || view === 'seller_login') && (
                <>
                    <div className="animate-fade-in" style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 24,
                        marginTop: 20,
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

                    <p style={{
                        textAlign: 'center',
                        fontSize: 11,
                        color: 'var(--text-tertiary)',
                        marginTop: 12,
                        opacity: 0.8,
                        cursor: 'pointer'
                    }} onClick={() => {
                        if (view === 'seller_login') {
                            setEmail('seller@galliqueen.com');
                            setPassword('password123');
                        } else {
                            setEmail('demo@galliqueen.com');
                            setPassword('password123');
                        }
                    }}>
                        {view === 'seller_login' ? 'Demo: Enter seller@galliqueen.com & password123' : t('demoHint')}
                    </p>
                </>
            )}
        </div>
    );
}
