import React, { useState } from 'react';
import Header from '../components/Header';
import { SELLERS } from '../data/mockData';
import { BadgeCheck, X, Check, Eye, AlertTriangle, Search } from 'lucide-react';

export default function AdminPanel({ onBack }) {
    const [sellers, setSellers] = useState(SELLERS.map(s => ({ ...s })));
    const [filter, setFilter] = useState('all');

    const filtered = sellers.filter(s => {
        if (filter === 'pending') return !s.verified;
        if (filter === 'verified') return s.verified;
        return true;
    });

    const handleVerify = (id) => {
        setSellers(prev => prev.map(s => s.id === id ? { ...s, verified: true } : s));
    };

    const handleReject = (id) => {
        setSellers(prev => prev.map(s => s.id === id ? { ...s, verified: false, rejected: true } : s));
    };

    return (
        <div className="page">
            <Header title="Admin Panel 🛡️" onBack={onBack} />

            {/* Stats */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                <div className="card" style={{ flex: 1, textAlign: 'center', padding: 14 }}>
                    <h3 style={{ color: 'var(--purple-700)' }}>{sellers.length}</h3>
                    <p className="text-xs text-muted">Total Sellers</p>
                </div>
                <div className="card" style={{ flex: 1, textAlign: 'center', padding: 14 }}>
                    <h3 style={{ color: 'var(--success)' }}>{sellers.filter(s => s.verified).length}</h3>
                    <p className="text-xs text-muted">Verified</p>
                </div>
                <div className="card" style={{ flex: 1, textAlign: 'center', padding: 14 }}>
                    <h3 style={{ color: 'var(--warning)' }}>{sellers.filter(s => !s.verified).length}</h3>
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
                    }}>
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Seller List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="stagger">
                {filtered.map(seller => (
                    <div key={seller.id} className="card" style={{ padding: 16 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                            <div style={{
                                width: 48, height: 48, borderRadius: 'var(--radius-md)',
                                background: seller.verified ? 'var(--success-bg)' : 'var(--warning-bg)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 24,
                            }}>
                                {seller.verified ? '✅' : '⏳'}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <strong>{seller.businessName}</strong>
                                    {seller.verified && <BadgeCheck size={16} color="var(--success)" />}
                                </div>
                                <p className="text-sm text-muted">{seller.ownerName} · {seller.location.area}</p>
                            </div>
                        </div>
                        <p className="text-sm" style={{ marginBottom: 12, color: 'var(--text-secondary)' }}>
                            {seller.description}
                        </p>
                        <div style={{ display: 'flex', gap: 8 }}>
                            {!seller.verified && (
                                <button className="btn btn-sm" onClick={() => handleVerify(seller.id)}
                                    style={{ flex: 1, background: 'var(--success-bg)', color: 'var(--success)' }}>
                                    <Check size={16} /> Approve
                                </button>
                            )}
                            {!seller.rejected && (
                                <button className="btn btn-sm" onClick={() => handleReject(seller.id)}
                                    style={{ flex: 1, background: 'var(--error-bg)', color: 'var(--error)' }}>
                                    <X size={16} /> Reject
                                </button>
                            )}
                            <button className="btn btn-sm btn-secondary" style={{ flex: 0 }}>
                                <Eye size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
