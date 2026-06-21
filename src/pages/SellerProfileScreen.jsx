import React, { useState } from 'react';
import { getSellerReviews, getCategoryIcon, getCategoryName, getSellerProducts as getMockSellerProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import { Phone, MessageCircle, Star, MapPin, BadgeCheck, Clock, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';

export default function SellerProfileScreen({ seller, onBack, onCall, onChat, onProductSelect }) {
    const { t } = useLanguage();
    const { products: allProducts } = useApp();
    const [tab, setTab] = useState('products');

    const businessName = seller.businessName || seller.shopName || 'GalliQueen Shop';
    const ownerName = seller.ownerName || seller.fullName || 'Seller';
    const category = seller.category || 'clothing';
    const rating = seller.rating !== undefined ? seller.rating : 5.0;
    const reviewCount = seller.reviewCount !== undefined ? seller.reviewCount : 0;
    const distance = seller.distance || '0.5 km';
    const verified = seller.verified || seller.kycStatus === 'verified';
    const description = seller.description || 'Welcome to my digital shop! We offer quality products and services.';
    const phone = seller.phone || seller.mobileNumber || '';

    const isMock = seller.id && seller.id.toString().startsWith('s');

    // Filter products for this seller
    const liveProducts = allProducts.filter(p => p.sellerId === (seller._id || seller.id));
    const mockProducts = getMockSellerProducts(seller.id);

    const products = isMock ? mockProducts : liveProducts;
    const reviews = getSellerReviews(seller.id);

    // If products are still loading, show a skeleton or nothing for the array temporarily
    const displayProducts = products || [];

    return (
        <div className="page" style={{ padding: 0 }}>
            {/* Hero */}
            <div style={{
                background: 'var(--accent-gradient)',
                padding: '20px 20px 32px',
                borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
                position: 'relative',
            }}>
                <Header title="" onBack={onBack} light />

                <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
                    <div style={{
                        width: 80,
                        height: 80,
                        borderRadius: 'var(--radius-lg)',
                        background: 'rgba(255,255,255,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 40,
                        flexShrink: 0,
                    }}>
                        {getCategoryIcon(category)}
                    </div>
                    <div style={{ color: 'white', flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <h3 style={{ color: 'white' }}>{businessName}</h3>
                            {verified && <BadgeCheck size={18} color="#D4A843" />}
                        </div>
                        <p style={{ fontSize: 13, opacity: 0.8, marginTop: 2 }}>by {ownerName}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                            <span className="badge badge-gold" style={{ fontSize: 12 }}>
                                <Star size={12} fill="#B8860B" /> {rating} ({reviewCount})
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, opacity: 0.8 }}>
                                <MapPin size={12} /> {distance}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action buttons */}
            <div style={{
                display: 'flex',
                gap: 12,
                margin: '-20px 20px 0',
                position: 'relative',
                zIndex: 2,
            }}>
                <button className="btn btn-primary" style={{ flex: 1 }}
                    onClick={() => onCall?.(phone)}>
                    <Phone size={20} /> Call
                </button>
                <button className="btn btn-gold" style={{ flex: 1 }}
                    onClick={() => onChat?.(seller)}>
                    <MessageCircle size={20} /> Chat
                </button>
            </div>

            {/* Description */}
            <div style={{ padding: '20px 20px 0' }}>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
                    <span className="badge badge-purple">
                        {getCategoryIcon(category)} {getCategoryName(category, t)}
                    </span>
                    <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Clock size={10} /> Open now
                    </span>
                </div>
            </div>

            {/* Tabs */}
            <div style={{
                display: 'flex',
                gap: 0,
                margin: '20px 20px 0',
                borderBottom: '2px solid var(--purple-100)',
            }}>
                {['products', 'reviews'].map(tabName => (
                    <button key={tabName} onClick={() => setTab(tabName)} style={{
                        flex: 1,
                        padding: '12px 0',
                        fontSize: 15,
                        fontWeight: 600,
                        color: tab === tabName ? 'var(--purple-700)' : 'var(--text-tertiary)',
                        borderBottom: tab === tabName ? '2px solid var(--purple-700)' : '2px solid transparent',
                        marginBottom: -2,
                        transition: 'all 0.2s ease',
                        background: 'none',
                    }}>
                        {tabName === 'products' ? `🛍️ Products (${products === undefined ? '...' : displayProducts.length})` : `⭐ Reviews (${reviews.length})`}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div style={{ padding: 20, paddingBottom: 100 }}>
                {tab === 'products' ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }} className="stagger">
                        {displayProducts.map(p => (
                            <ProductCard key={p._id || p.id} product={p} onAdd={() => onProductSelect?.(p)} />
                        ))}
                        {products !== undefined && displayProducts.length === 0 && (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>
                                <p style={{ fontSize: 36 }}>📦</p>
                                <p>No products yet</p>
                            </div>
                        )}
                        {products === undefined && (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>
                                <div className="spinner" style={{ width: 24, height: 24, margin: '0 auto', border: '3px solid var(--purple-200)', borderTopColor: 'var(--purple-600)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="stagger">
                        {reviews.map((r, i) => (
                            <div key={i} className="card" style={{ padding: 16 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                    <span style={{ fontWeight: 600 }}>{r.customerName}</span>
                                    <div className="stars" style={{ display: 'flex', gap: 2 }}>
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <Star key={i} size={14} fill={i < r.rating ? '#D4A843' : 'transparent'} color={i < r.rating ? '#D4A843' : '#ddd'} />
                                        ))}
                                    </div>
                                </div>
                                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r.comment}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
