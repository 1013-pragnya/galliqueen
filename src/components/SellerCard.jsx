import React from 'react';
import { Star, MapPin, BadgeCheck } from 'lucide-react';
import { getCategoryIcon, getCategoryName } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

export default function SellerCard({ seller, compact, onClick }) {
    const { t } = useLanguage();

    if (compact) {
        return (
            <button className="card" onClick={onClick} style={{
                padding: 14,
                textAlign: 'left',
                cursor: 'pointer',
                width: '100%',
            }}>
                <div style={{
                    width: '100%',
                    height: 80,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--accent-gradient-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 10,
                    fontSize: 32,
                }}>
                    {getCategoryIcon(seller.category)}
                </div>
                <h4 style={{ fontSize: 14, lineHeight: 1.3 }}>{seller.businessName}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                    <Star size={12} fill="#D4A843" color="#D4A843" />
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{seller.rating}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>· {seller.distance}</span>
                </div>
            </button>
        );
    }

    return (
        <button className="card" onClick={onClick} style={{
            display: 'flex',
            gap: 14,
            padding: 16,
            textAlign: 'left',
            cursor: 'pointer',
            width: '100%',
        }}>
            <div style={{
                width: 72,
                height: 72,
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-gradient-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 32,
                flexShrink: 0,
            }}>
                {getCategoryIcon(seller.category)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <h4 style={{ fontSize: 15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {seller.businessName}
                    </h4>
                    {seller.verified && <BadgeCheck size={16} color="var(--purple-600)" />}
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                    by {seller.ownerName} · {getCategoryName(seller.category, t)}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 13, fontWeight: 600 }}>
                        <Star size={14} fill="#D4A843" color="#D4A843" />
                        {seller.rating}
                        <span style={{ fontWeight: 400, color: 'var(--text-tertiary)' }}>({seller.reviewCount})</span>
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: 'var(--text-tertiary)' }}>
                        <MapPin size={12} /> {seller.distance}
                    </span>
                </div>
            </div>
        </button>
    );
}
