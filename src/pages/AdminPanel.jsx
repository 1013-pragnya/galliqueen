import React, { useState } from 'react';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { BadgeCheck, X, Check, Eye, AlertTriangle, Search } from 'lucide-react';

export default function AdminPanel({ onBack }) {
    const { sellers: contextSellers, updateSellerStatus, logout } = useApp();
    const [verifiedMockIds, setVerifiedMockIds] = useState([]);
    const [rejectedMockIds, setRejectedMockIds] = useState([]);
    const [filter, setFilter] = useState('all');

    const sellers = (contextSellers || []).map(s => {
        const isMock = s.id && s.id.toString().startsWith('s');
        if (isMock) {
            return {
                ...s,
                verified: verifiedMockIds.includes(s.id) ? true : (rejectedMockIds.includes(s.id) ? false : s.verified),
                rejected: rejectedMockIds.includes(s.id) ? true : (verifiedMockIds.includes(s.id) ? false : s.rejected)
            };
        }
        return s;
    });

    const isVerified = (seller) => {
        const isMock = seller.id && seller.id.toString().startsWith('s');
        if (isMock) {
            return seller.verified;
        }
        return seller.kycStatus === 'verified' && seller.accountStatus === 'active';
    };

    const isPending = (seller) => {
        const isMock = seller.id && seller.id.toString().startsWith('s');
        if (isMock) {
            return !seller.verified && !seller.rejected;
        }
        return seller.accountStatus === 'pending';
    };

    const isRejected = (seller) => {
        const isMock = seller.id && seller.id.toString().startsWith('s');
        if (isMock) {
            return !!seller.rejected;
        }
        return seller.accountStatus === 'rejected';
    };

    const filtered = sellers.filter(s => {
        if (filter === 'pending') return isPending(s);
        if (filter === 'verified') return isVerified(s);
        return true;
    });

    const handleVerify = async (seller) => {
        const isMock = seller.id && seller.id.toString().startsWith('s');
        if (isMock) {
            setVerifiedMockIds(prev => [...prev, seller.id]);
            setRejectedMockIds(prev => prev.filter(id => id !== seller.id));
        } else {
            try {
                await updateSellerStatus(seller.id, {
                    kycStatus: 'verified',
                    accountStatus: 'active'
                });
            } catch (err) {
                console.error("Failed to verify seller:", err);
                alert("Failed to verify seller: " + err.message);
            }
        }
    };

    const handleReject = async (seller) => {
        const isMock = seller.id && seller.id.toString().startsWith('s');
        if (isMock) {
            setRejectedMockIds(prev => [...prev, seller.id]);
            setVerifiedMockIds(prev => prev.filter(id => id !== seller.id));
        } else {
            try {
                await updateSellerStatus(seller.id, {
                    accountStatus: 'rejected'
                });
            } catch (err) {
                console.error("Failed to reject seller:", err);
                alert("Failed to reject seller: " + err.message);
            }
        }
    };

    return (
        <div className="page">
            <Header 
                title="Admin Panel 🛡️" 
                onBack={onBack} 
                rightAction={
                    <button 
                        onClick={logout} 
                        style={{
                            padding: '8px 12px',
                            background: 'var(--error-bg)',
                            color: 'var(--error)',
                            border: 'none',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            fontSize: 13,
                            fontWeight: 600,
                        }}
                    >
                        Log Out
                    </button>
                }
            />

            {/* Stats */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                <div className="card" style={{ flex: 1, textAlign: 'center', padding: 14 }}>
                    <h3 style={{ color: 'var(--purple-700)' }}>{sellers.length}</h3>
                    <p className="text-xs text-muted">Total Sellers</p>
                </div>
                <div className="card" style={{ flex: 1, textAlign: 'center', padding: 14 }}>
                    <h3 style={{ color: 'var(--success)' }}>{sellers.filter(s => isVerified(s)).length}</h3>
                    <p className="text-xs text-muted">Verified</p>
                </div>
                <div className="card" style={{ flex: 1, textAlign: 'center', padding: 14 }}>
                    <h3 style={{ color: 'var(--warning)' }}>{sellers.filter(s => isPending(s)).length}</h3>
                    <p className="text-xs text-muted">Pending</p>
                </div>
            </div>

            {/* Filters */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                {[
                    { key: 'all', label: 'All' },
                    { key: 'pending', label: '⏳ Pending' },
                    { key: 'verified', label: '✅ Verified' },
                ].map(f => (
                    <button key={f.key} onClick={() => setFilter(f.key)} style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: 13,
                        fontWeight: 600,
                        background: filter === f.key ? 'var(--purple-700)' : 'var(--bg-input)',
                        color: filter === f.key ? 'white' : 'var(--text-secondary)',
                        border: 'none',
                        cursor: 'pointer'
                    }}>
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Seller List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="stagger">
                {filtered.map(seller => {
                    const verified = isVerified(seller);
                    const pending = isPending(seller);
                    const rejected = isRejected(seller);
                    const businessName = seller.businessName || seller.shopName || 'GalliQueen Shop';
                    const ownerName = seller.ownerName || seller.fullName || 'Seller';
                    const area = seller.location?.area || 'Hyderabad';
                    const desc = seller.description || 'Welcome to my digital shop!';

                    return (
                        <div key={seller.id} className="card" style={{ padding: 16 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                                <div style={{
                                    width: 48, height: 48, borderRadius: 'var(--radius-md)',
                                    background: verified ? 'var(--success-bg)' : rejected ? 'var(--error-bg)' : 'var(--warning-bg)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 24,
                                }}>
                                    {verified ? '✅' : rejected ? '❌' : '⏳'}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <strong>{businessName}</strong>
                                        {verified && <BadgeCheck size={16} color="var(--success)" />}
                                    </div>
                                    <p className="text-sm text-muted">{ownerName} · {area}</p>
                                </div>
                            </div>
                            <p className="text-sm" style={{ marginBottom: 12, color: 'var(--text-secondary)' }}>
                                {desc}
                            </p>
                            <div style={{ display: 'flex', gap: 8 }}>
                                {!verified && (
                                    <button className="btn btn-sm" onClick={() => handleVerify(seller)}
                                        style={{ flex: 1, background: 'var(--success-bg)', color: 'var(--success)', height: 'auto', padding: '8px', border: 'none', cursor: 'pointer' }}>
                                        <Check size={16} /> Approve
                                    </button>
                                )}
                                {!rejected && (
                                    <button className="btn btn-sm" onClick={() => handleReject(seller)}
                                        style={{ flex: 1, background: 'var(--error-bg)', color: 'var(--error)', height: 'auto', padding: '8px', border: 'none', cursor: 'pointer' }}>
                                        <X size={16} /> Reject
                                    </button>
                                )}
                                <button className="btn btn-sm btn-secondary" style={{ flex: 0, height: 'auto', padding: '8px' }}>
                                    <Eye size={16} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
