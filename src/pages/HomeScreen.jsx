import React, { useState } from 'react';
import { CATEGORIES, TESTIMONIALS } from '../data/mockData';
import SellerCard from '../components/SellerCard';
import SearchBar from '../components/SearchBar';
import CategoryPill from '../components/CategoryPill';
import VideoModal from '../components/VideoModal';
import { MapPin, Bell, Crown, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';

export default function HomeScreen({ onSellerClick }) {
    const { location, currentUser, role, sellers } = useApp();
    const { t } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeVideo, setActiveVideo] = useState(null);

    // Filter out inactive/pending non-mock sellers
    const displaySellers = (sellers || []).filter(s => {
        // Mock sellers have id starting with 's' or similar, or don't have 'accountType' field
        const isMock = s.id && s.id.toString().startsWith('s');
        if (!isMock) {
            // For live/database sellers, they must be active/approved
            if (s.accountStatus !== 'active') return false;
        }
        return true;
    });

    const filteredSellers = displaySellers.filter(s => {
        const businessName = s.businessName || s.shopName || '';
        const ownerName = s.ownerName || s.fullName || '';
        const category = s.category || 'clothing';

        if (selectedCategory && category !== selectedCategory) return false;
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            return businessName.toLowerCase().includes(q)
                || category.toLowerCase().includes(q)
                || ownerName.toLowerCase().includes(q);
        }
        return true;
    });

    const topRated = [...displaySellers].sort((a, b) => {
        const rA = a.rating !== undefined ? a.rating : 5.0;
        const rB = b.rating !== undefined ? b.rating : 5.0;
        return rB - rA;
    }).slice(0, 4);

    return (
        <div className="page">
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 20,
            }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <MapPin size={14} color="var(--purple-600)" />
                        <span className="text-sm text-muted">{location?.city || 'Hyderabad'}</span>
                    </div>
                    <h3 style={{ marginTop: 2 }}>
                        {t('hello')}{currentUser?.name ? `, ${currentUser.name}` : ''} 👋
                    </h3>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-icon" style={{ background: 'var(--purple-100)' }}>
                        <Bell size={20} color="var(--purple-700)" />
                    </button>
                    <button className="btn btn-icon" style={{ background: 'var(--accent-gradient)' }}>
                        <Crown size={20} color="white" />
                    </button>
                </div>
            </div>

            {/* Hero banner */}
            <div className="animate-slide-up" style={{
                background: 'var(--accent-gradient)',
                borderRadius: 'var(--radius-lg)',
                padding: 24,
                marginBottom: 24,
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute',
                    top: -20, right: -20,
                    width: 100, height: 100,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                }} />
                <h2 style={{ color: 'white', fontSize: 20, lineHeight: 1.4 }}>
                    {t('discoverTitle')}
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 8 }}>
                    {t('discoverSubtitle')}
                </p>
            </div>

            {/* Search */}
            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder={t('searchPlaceholder')}
            />

            {/* Categories */}
            <div style={{ marginTop: 24, marginBottom: 8 }}>
                <h4>{t('categories')}</h4>
            </div>
            <div style={{
                display: 'flex',
                gap: 10,
                overflowX: 'auto',
                paddingBottom: 8,
                marginBottom: 16,
            }}>
                <CategoryPill
                    icon="🏠"
                    name={t('all')}
                    isActive={!selectedCategory}
                    onClick={() => setSelectedCategory(null)}
                />
                {CATEGORIES.map(cat => (
                    <CategoryPill
                        key={cat.id}
                        icon={cat.icon}
                        name={t(`cat${cat.id.charAt(0).toUpperCase() + cat.id.slice(1)}`) || cat.name}
                        isActive={selectedCategory === cat.id}
                        onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                    />
                ))}
            </div>

            {/* Nearby Sellers */}
            <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4>
                    {selectedCategory
                        ? (t(`cat${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`) || CATEGORIES.find(c => c.id === selectedCategory)?.name)
                        : t('nearbyBusinesses')}
                </h4>
                <span className="text-sm text-muted">{filteredSellers.length} {t('found')}</span>
            </div>

            <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {filteredSellers.map(seller => (
                    <SellerCard key={seller.id} seller={seller} onClick={() => onSellerClick?.(seller)} />
                ))}
                {filteredSellers.length === 0 && (
                    <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>
                        <p style={{ fontSize: 40, marginBottom: 12 }}>🔍</p>
                        <p>No businesses found</p>
                        <p className="text-sm">Try a different category or search</p>
                    </div>
                )}
            </div>

            {/* Top Rated (when no filter) */}
            {!selectedCategory && !searchQuery && (
                <>
                    <div style={{ marginTop: 32, marginBottom: 12 }}>
                        <h4>⭐ Top Rated</h4>
                        <p style={{
                            marginTop: 4,
                            fontSize: 14,
                            color: 'var(--text-tertiary)',
                        }}>
                            {t('discoverSubtitle')}
                        </p>
                    </div>
                    <div style={{
                        display: 'flex',
                        gap: 14,
                        overflowX: 'auto',
                        paddingBottom: 8,
                    }}>
                        {topRated.map(seller => (
                            <div key={seller.id} style={{ minWidth: 200, flexShrink: 0 }}>
                                <SellerCard seller={seller} compact onClick={() => onSellerClick?.(seller)} />
                            </div>
                        ))}
                    </div>
                </>
            )}



            <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        </div>
    );
}
