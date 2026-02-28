import React, { useState } from 'react';
import { getSellerProducts, getSellerReviews, getCategoryIcon, getCategoryName } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import { Phone, MessageCircle, Star, MapPin, BadgeCheck, Clock, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SellerProfileScreen({ seller, onBack, onCall, onChat, onProductSelect }) {
    const { t } = useLanguage();
    const [tab, setTab] = useState('products');
    const products = getSellerProducts(seller.id);
    const reviews = getSellerReviews(seller.id);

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
                        {getCategoryIcon(seller.category)}
                    </div>
                    <div style={{ color: 'white', flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <h3 style={{ color: 'white' }}>{seller.businessName}</h3>
                            {seller.verified && <BadgeCheck size={18} color="#D4A843" />}
                        </div>
                        <p style={{ fontSize: 13, opacity: 0.8, marginTop: 2 }}>by {seller.ownerName}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                            <span className="badge badge-gold" style={{ fontSize: 12 }}>
                                <Star size={12} fill="#B8860B" /> {seller.rating} ({seller.reviewCount})
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, opacity: 0.8 }}>
                                <MapPin size={12} /> {seller.distance}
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
                    onClick={() => onCall?.(seller.phone)}>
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
                    {seller.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12 }}>
                    <span className="badge badge-purple">
                        {getCategoryIcon(seller.category)} {getCategoryName(seller.category, t)}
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
                {['products', 'reviews'].map(t => (
                    <button key={t} onClick={() => setTab(t)} style={{
                        flex: 1,
                        padding: '12px 0',
                        fontSize: 15,
                        fontWeight: 600,
                        color: tab === t ? 'var(--purple-700)' : 'var(--text-tertiary)',
                        borderBottom: tab === t ? '2px solid var(--purple-700)' : '2px solid transparent',
                        marginBottom: -2,
                        transition: 'all 0.2s ease',
                        background: 'none',
                    }}>
                        {t === 'products' ? `🛍️ Products (${products.length})` : `⭐ Reviews (${reviews.length})`}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div style={{ padding: 20, paddingBottom: 100 }}>
                {tab === 'products' ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }} className="stagger">
                        {products.map(p => (
                            <ProductCard key={p.id} product={p} onAdd={() => onProductSelect?.(p)} />
                        ))}
                        {products.length === 0 && (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>
                                <p style={{ fontSize: 36 }}>📦</p>
                                <p>No products yet</p>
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
