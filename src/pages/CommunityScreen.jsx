import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Heart, MessageCircle, Share2, MoreVertical, BadgeCheck, Play, Facebook, Instagram, Youtube } from 'lucide-react';
import VideoModal from '../components/VideoModal';

const MOCK_POSTS = [
    {
        id: 'cp1',
        authorName: 'Sneha Reddy',
        authorCategory: 'stitching',
        category: 'womenTips',
        content: 'Hey everyone! 🌸 If you want a professional finish for your blouse necklines, try using bias tape instead of simple folding. It completely changed how my blouses turn out! Let me know in comments if you want a detailed video. 🧵✨',
        image: 'https://picsum.photos/seed/stitching1/800/800',
        likes: 124,
        comments: 18,
        timeAgo: '2h ago',
        isVerified: true,
    },
    {
        id: 'cp2',
        authorName: 'Radha Kumari',
        authorCategory: 'pickles',
        category: 'businessAdvice',
        content: 'Small tip for food businesses: Always use glass jars for packaging instead of plastic. Customers love the premium feel, and it keeps the food fresh longer! It increased my repeat orders by 30%. 📈🫙',
        image: 'https://picsum.photos/seed/business/800/800',
        videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        duration: '2:15',
        likes: 89,
        comments: 5,
        timeAgo: '5h ago',
        isVerified: true,
    },
    {
        id: 'cp3',
        authorName: 'GalliQueen Admin',
        authorCategory: 'admin',
        category: 'govSchemes',
        content: '📢 Updates for Women Entrepreneurs! The Govt has announced a new subsidy scheme under Mudra Yojana for women-run micro-businesses. You can get a loan of up to ₹50,000 without collateral. Swipe to see the required documents. 🏢💼',
        image: 'https://picsum.photos/seed/govtscheme/800/800',
        likes: 245,
        comments: 42,
        timeAgo: '1d ago',
        isVerified: true,
    },
    {
        id: 'cp4',
        authorName: 'Zara Begum',
        authorCategory: 'mehendi',
        category: 'womenTips',
        content: 'Struggling with dark mehendi stains? Keep sugar and lemon syrup handy while applying. Once it starts drying, dab it gently. The color tomorrow will be absolutely stunning! 🌿❤️',
        image: 'https://picsum.photos/seed/mehendi/800/800',
        videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        duration: '1:45',
        likes: 312,
        comments: 26,
        timeAgo: '1d ago',
        isVerified: true,
    }
];

export default function CommunityScreen() {
    const { t } = useLanguage();
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [activeVideo, setActiveVideo] = useState(null);

    // To handle localized likes text nicely
    const [likedPosts, setLikedPosts] = useState(new Set());

    const filters = [
        { id: 'all', label: t('all') },
        { id: 'womenTips', label: t('womenTips') },
        { id: 'businessAdvice', label: t('businessAdvice') },
        { id: 'govSchemes', label: t('govSchemes') }
    ];

    const filteredPosts = selectedFilter === 'all'
        ? MOCK_POSTS
        : MOCK_POSTS.filter(post => post.category === selectedFilter);

    const handleLike = (postId) => {
        const newLiked = new Set(likedPosts);
        if (newLiked.has(postId)) {
            newLiked.delete(postId);
        } else {
            newLiked.add(postId);
        }
        setLikedPosts(newLiked);
    };

    return (
        <div style={{ paddingBottom: 80, minHeight: '100vh', background: 'var(--bg-app)' }}>
            {/* Header */}
            <header style={{
                position: 'sticky', top: 0, zIndex: 50,
                background: 'var(--bg-card)', padding: '16px 20px',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
                <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                    {t('community')}
                </h1>
            </header>

            {/* Social Links Banner */}
            <div style={{
                background: 'linear-gradient(to right, var(--purple-50), var(--blue-50))',
                padding: '12px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-color)'
            }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
                    Connect with GalliQueen
                </span>
                <div style={{ display: 'flex', gap: 16 }}>
                    <a href="https://youtube.com/@galliqueen" target="_blank" rel="noopener noreferrer" style={{ color: '#ef4444', display: 'flex', alignItems: 'center' }}>
                        <Youtube size={22} />
                    </a>
                    <a href="https://instagram.com/galliqueen" target="_blank" rel="noopener noreferrer" style={{ color: '#e1306c', display: 'flex', alignItems: 'center' }}>
                        <Instagram size={20} />
                    </a>
                    <a href="https://facebook.com/galliqueen" target="_blank" rel="noopener noreferrer" style={{ color: '#1877f2', display: 'flex', alignItems: 'center' }}>
                        <Facebook size={20} />
                    </a>
                </div>
            </div>

            {/* Filter Pills */}
            <div style={{
                display: 'flex', gap: 10, padding: '12px 20px',
                overflowX: 'auto', background: 'var(--bg-card)',
                borderBottom: '1px solid var(--border-color)',
                position: 'sticky', top: 56, zIndex: 40
            }}>
                {filters.map(f => (
                    <button
                        key={f.id}
                        onClick={() => setSelectedFilter(f.id)}
                        style={{
                            padding: '6px 16px',
                            borderRadius: 20,
                            whiteSpace: 'nowrap',
                            fontSize: 13,
                            fontWeight: 600,
                            border: 'none',
                            cursor: 'pointer',
                            background: selectedFilter === f.id ? 'var(--purple-700)' : 'var(--bg-input)',
                            color: selectedFilter === f.id ? 'white' : 'var(--text-secondary)',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Feed */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
                {filteredPosts.map(post => {
                    const isLiked = likedPosts.has(post.id);
                    return (
                        <div key={post.id} style={{
                            background: 'var(--bg-card)',
                            borderTop: '1px solid var(--border-color)',
                            borderBottom: '1px solid var(--border-color)',
                            padding: '16px 0'
                        }}>
                            {/* Post Header */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', marginBottom: 12 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: 20,
                                        background: 'var(--purple-100)', color: 'var(--purple-700)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: 700, fontSize: 16
                                    }}>
                                        {post.authorName.charAt(0)}
                                    </div>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>
                                                {post.authorName}
                                            </span>
                                            {post.isVerified && <BadgeCheck size={14} color="var(--purple-600)" fill="currentColor" />}
                                        </div>
                                        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <span>{post.authorCategory === 'admin' ? 'Community Admin' : t(`cat${post.authorCategory.charAt(0).toUpperCase() + post.authorCategory.slice(1)}`)}</span>
                                            <span>•</span>
                                            <span>{post.timeAgo}</span>
                                        </div>
                                    </div>
                                </div>
                                <button style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)' }}>
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            {/* Post Image & Video Overlay */}
                            <div
                                style={{ position: 'relative', cursor: post.videoUrl ? 'pointer' : 'default' }}
                                onClick={() => {
                                    if (post.videoUrl) {
                                        setActiveVideo({
                                            videoUrl: post.videoUrl,
                                            title: post.content.substring(0, 40) + '...', // truncate for title
                                            name: post.authorName,
                                            business: t(`cat${post.authorCategory.charAt(0).toUpperCase() + post.authorCategory.slice(1)}`),
                                            type: post.authorCategory === 'admin' ? 'admin' : 'seller',
                                            duration: post.duration
                                        });
                                    }
                                }}
                            >
                                <img src={post.image} alt="Post" style={{
                                    width: '100%', height: 300, objectFit: 'cover', display: 'block'
                                }} />

                                {post.videoUrl && (
                                    <>
                                        <div style={{
                                            position: 'absolute',
                                            top: 0, left: 0, right: 0, bottom: 0,
                                            background: 'rgba(0,0,0,0.2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <div style={{
                                                background: 'rgba(255,255,255,0.3)',
                                                backdropFilter: 'blur(4px)',
                                                width: 60, height: 60,
                                                borderRadius: '50%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                <Play fill="white" color="white" size={30} style={{ marginLeft: 6 }} />
                                            </div>
                                        </div>
                                        <div style={{
                                            position: 'absolute',
                                            bottom: 12, right: 12,
                                            background: 'rgba(0,0,0,0.7)',
                                            color: 'white',
                                            fontSize: 12,
                                            padding: '4px 8px',
                                            borderRadius: 4,
                                            fontWeight: 600
                                        }}>
                                            {post.duration}
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Post Content */}
                            <div style={{ padding: '12px 16px 0' }}>
                                <p style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.5, margin: 0 }}>
                                    <span style={{ fontWeight: 600, marginRight: 6 }}>{post.authorName}</span>
                                    {post.content}
                                </p>
                            </div>

                            {/* Actions */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '16px 16px 0' }}>
                                <button
                                    onClick={() => handleLike(post.id)}
                                    style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: isLiked ? '#ef4444' : 'var(--text-secondary)' }}
                                >
                                    <Heart size={22} fill={isLiked ? '#ef4444' : 'none'} />
                                    <span style={{ fontSize: 13, fontWeight: 500 }}>{post.likes + (isLiked ? 1 : 0)}</span>
                                </button>
                                <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
                                    <MessageCircle size={22} />
                                    <span style={{ fontSize: 13, fontWeight: 500 }}>{post.comments}</span>
                                </button>
                                <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--text-secondary)', marginLeft: 'auto' }}>
                                    <Share2 size={20} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        </div>
    );
}
