import React, { useState } from 'react';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Camera, Plus, IndianRupee, Tag, FileText, Check, Truck, Package, MapPin, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import { useMutation, useAction } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function AddProductScreen({ onBack, onSave }) {
    const { canAddProduct, isTrialActive, getTrialDaysRemaining, currentUser } = useApp();
    const { t } = useLanguage();

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [imagePreview, setImagePreview] = useState(null);
    const [saved, setSaved] = useState(false);

    // New Delivery Fields
    const [deliveryType, setDeliveryType] = useState('PLATFORM'); // PLATFORM or SELF
    const [weight, setWeight] = useState(''); // in grams
    const [sellerPincode, setSellerPincode] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [isGeneratingAI, setIsGeneratingAI] = useState(false);

    const addProductMutation = useMutation(api.products.addProduct);
    const generateDescriptionAction = useAction(api.ai.generateDescription);
    const blocked = !canAddProduct();

    const handleImageSelect = () => {
        setImagePreview('📸');
    };

    const handleGenerateAI = async () => {
        if (!name || !category) {
            alert("Please enter a Product Name and select a Category first!");
            return;
        }
        setIsGeneratingAI(true);
        try {
            const result = await generateDescriptionAction({ name, category });
            setDescription(result);
        } catch (error) {
            console.error("AI Generation error:", error);
            alert("Failed to generate description.");
        } finally {
            setIsGeneratingAI(false);
        }
    };

    const handleSave = async () => {
        if (!name || !price || (deliveryType === 'PLATFORM' && (!weight || !sellerPincode))) return;

        setIsSaving(true);
        try {
            const productData = {
                name,
                price: Number(price),
                description,
                category,
                images: [], // Placeholder for real image URLs later
                weight: Number(weight) || 0,
                deliveryType,
                sellerPincode,
                sellerId: currentUser?.uid || "mock-seller",
                sellerName: currentUser?.name || "Seller",
            };

            await addProductMutation(productData);
            setSaved(true);
            setTimeout(() => {
                onSave?.(productData);
            }, 1500);
        } catch (error) {
            console.error("Error saving product:", error);
            alert("Failed to save product. Check if subscription is active.");
        } finally {
            setIsSaving(false);
        }
    };

    if (blocked) {
        return (
            <div className="page">
                <Header title={t('addProduct')} onBack={onBack} />
                <div style={{ textAlign: 'center', padding: '60px 24px' }}>
                    <p style={{ fontSize: 48, marginBottom: 16 }}>🔒</p>
                    <h3>{t('subscription')}</h3>
                    <p className="text-muted" style={{ marginTop: 8, lineHeight: 1.6 }}>
                        {t('subscriptionDesc')}
                    </p>
                    <button className="btn btn-primary" style={{ marginTop: 24, maxWidth: 280 }}>
                        {t('payNow')}
                    </button>
                </div>
            </div>
        );
    }

    if (saved) {
        return (
            <div className="page-full" style={{
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 16,
            }}>
                <div className="animate-scale-in" style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'var(--success-bg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Check size={40} color="var(--success)" />
                </div>
                <h3 className="animate-slide-up">{t('addProduct')} ✅ 🎉</h3>
                <p className="text-muted animate-slide-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
                    Your product is now live for nearby customers
                </p>
            </div>
        );
    }

    return (
        <div className="page">
            <Header title={t('addProduct')} onBack={onBack} />

            {isTrialActive() && (
                <div style={{
                    background: 'var(--accent-gradient-light)',
                    borderRadius: 'var(--radius-md)',
                    padding: '10px 16px', marginBottom: 20,
                    display: 'flex', alignItems: 'center', gap: 8,
                }}>
                    <span style={{ fontSize: 14 }}>💜</span>
                    <span style={{ fontSize: 13, color: 'var(--purple-700)', fontWeight: 500 }}>
                        {t('freeTrial')}: {getTrialDaysRemaining()} {t('daysRemaining')}
                    </span>
                </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Image upload */}
                <button
                    onClick={handleImageSelect}
                    style={{
                        width: '100%', height: 180,
                        borderRadius: 'var(--radius-lg)',
                        border: '2px dashed var(--purple-400)',
                        background: 'var(--bg-input)',
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center', gap: 8,
                        cursor: 'pointer',
                    }}>
                    {imagePreview ? (
                        <span style={{ fontSize: 64 }}>{imagePreview}</span>
                    ) : (
                        <>
                            <Camera size={32} color="var(--purple-400)" />
                            <span style={{ color: 'var(--text-tertiary)', fontSize: 14 }}>
                                {t('addPhoto')}
                            </span>
                        </>
                    )}
                </button>

                <div className="input-group">
                    <label><Tag size={14} style={{ display: 'inline', verticalAlign: -2 }} /> {t('productName')}</label>
                    <input className="input" placeholder="e.g. Blouse Stitching, Mango Pickle..."
                        value={name} onChange={e => setName(e.target.value)} />
                </div>

                <div className="input-group">
                    <label><IndianRupee size={14} style={{ display: 'inline', verticalAlign: -2 }} /> {t('price')}</label>
                    <input className="input" type="number" placeholder="e.g. 350"
                        value={price} onChange={e => setPrice(e.target.value)} />
                </div>

                <div className="input-group">
                    <label>{t('category')}</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {CATEGORIES.map(cat => (
                            <button key={cat.id} onClick={() => setCategory(cat.id)} style={{
                                padding: '8px 14px',
                                borderRadius: 'var(--radius-full)',
                                fontSize: 13, fontWeight: 500,
                                background: category === cat.id ? 'var(--purple-700)' : 'var(--bg-input)',
                                color: category === cat.id ? 'white' : 'var(--text-secondary)',
                                border: 'none', cursor: 'pointer', transition: 'all 0.15s ease',
                            }}>
                                {cat.icon} {t(`cat${cat.id.charAt(0).toUpperCase() + cat.id.slice(1)}`) || cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="input-group">
                    <label><Truck size={14} style={{ display: 'inline', verticalAlign: -2 }} /> Delivery Method</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        <button
                            onClick={() => setDeliveryType('PLATFORM')}
                            className={`btn ${deliveryType === 'PLATFORM' ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: 12, height: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}
                        >
                            <span style={{ fontWeight: 600 }}>We Deliver</span>
                            <span style={{ fontSize: 11, opacity: 0.8 }}>GalliQueen handles shipping</span>
                        </button>
                        <button
                            onClick={() => setDeliveryType('SELF')}
                            className={`btn ${deliveryType === 'SELF' ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: 12, height: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}
                        >
                            <span style={{ fontWeight: 600 }}>Self Delivery</span>
                            <span style={{ fontSize: 11, opacity: 0.8 }}>You handle shipping</span>
                        </button>
                    </div>
                </div>

                {deliveryType === 'PLATFORM' && (
                    <div className="animate-slide-up" style={{ display: 'flex', gap: 16 }}>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label><Package size={14} style={{ display: 'inline', verticalAlign: -2 }} /> Weight (g)</label>
                            <input className="input" type="number" placeholder="e.g. 500"
                                value={weight} onChange={e => setWeight(e.target.value)} />
                        </div>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label><MapPin size={14} style={{ display: 'inline', verticalAlign: -2 }} /> Pincode</label>
                            <input className="input" type="number" placeholder="Pickup Pincode"
                                value={sellerPincode} onChange={e => setSellerPincode(e.target.value)} />
                        </div>
                    </div>
                )}

                {deliveryType === 'SELF' && (
                    <div className="animate-scale-in" style={{ padding: 12, borderRadius: 8, background: 'var(--bg-card)', border: '1px solid var(--border)', fontSize: 12, color: 'var(--text-secondary)' }}>
                        <p>ℹ️ <b>Self Delivery Note:</b> You are responsible for delivering this product. GalliQueen is not responsible for any delays or disputes regarding self-delivered items.</p>
                    </div>
                )}

                <div className="input-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <label style={{ marginBottom: 0 }}><FileText size={14} style={{ display: 'inline', verticalAlign: -2 }} /> {t('productDesc')}</label>
                        <button
                            className="btn btn-sm"
                            onClick={handleGenerateAI}
                            disabled={isGeneratingAI || !name || !category}
                            style={{
                                background: 'linear-gradient(135deg, var(--purple-100), var(--peach-100))',
                                color: 'var(--purple-700)',
                                border: '1px solid var(--purple-200)',
                                padding: '4px 10px',
                                gap: 6,
                                display: 'flex',
                                alignItems: 'center',
                                borderRadius: 'var(--radius-full)',
                                opacity: (!name || !category || isGeneratingAI) ? 0.6 : 1
                            }}
                        >
                            <Sparkles size={14} color={(!name || !category) ? "var(--text-tertiary)" : "var(--gold-600)"} />
                            <span style={{ fontSize: 12, fontWeight: 600 }}>{isGeneratingAI ? "Generating..." : "Write with AI"}</span>
                        </button>
                    </div>
                    <textarea className="input" rows={3} placeholder="Tell customers about your product..."
                        value={description} onChange={e => setDescription(e.target.value)}
                        style={{ resize: 'vertical', minHeight: 80 }} />
                </div>

                <button
                    className="btn btn-primary"
                    onClick={handleSave}
                    disabled={isSaving || !name || !price || (deliveryType === 'PLATFORM' && (!weight || !sellerPincode))}
                >
                    <Plus size={20} /> {isSaving ? "Saving..." : t('save')}
                </button>
            </div>
        </div>
    );
}
