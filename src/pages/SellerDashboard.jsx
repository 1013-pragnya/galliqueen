import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SAMPLE_ORDERS } from '../data/mockData';
import SubscriptionBanner from '../components/SubscriptionBanner';
import OrderCard from '../components/OrderCard';
import { Package, IndianRupee, ShoppingCart, Plus, TrendingUp, Eye } from 'lucide-react';

export default function SellerDashboard({ onAddProduct, onViewOrders, onSubscription }) {
    const { currentUser, getTrialDaysRemaining, isTrialActive, products, orders, deleteProduct } = useApp();
    const { t } = useLanguage();

    if (currentUser?.role !== 'seller' && currentUser?.accountType !== 'seller') {
        return (
            <div className="page" style={{ padding: 24, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80dvh' }}>
                <p style={{ fontSize: 48, marginBottom: 16 }}>🔒</p>
                <h3>Access Denied</h3>
                <p className="text-muted" style={{ marginTop: 8 }}>Only registered sellers can access this dashboard.</p>
            </div>
        );
    }

    const isPending = currentUser.accountStatus === 'pending';
    const sellerOrders = orders && orders.length > 0 ? orders : SAMPLE_ORDERS;
    const totalEarnings = sellerOrders.reduce((sum, o) => sum + (o.totalAmount || o.total || 0), 0);
    const myProducts = (products || []).filter(p => p.sellerId === currentUser.uid);

    return (
        <div className="page">
            {/* Seller Status Banner */}
            <div style={{
                background: isPending ? 'linear-gradient(135deg, #FEF3C7, #FDE68A)' : 'linear-gradient(135deg, #D1FAE5, #A7F3D0)',
                border: isPending ? '1px solid #F59E0B' : '1px solid #10B981',
                color: isPending ? '#B45309' : '#065F46',
                padding: '14px 18px',
                borderRadius: 'var(--radius-md)',
                marginBottom: 20,
                fontWeight: 600,
                fontSize: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
            }} className="animate-fade-in">
                <span>{isPending ? '⏳' : '👑'}</span>
                <span>
                    {isPending 
                        ? 'Your account is under review.' 
                        : 'Welcome to GalliQueen Seller Dashboard.'
                    }
                </span>
            </div>

            {/* Header */}
            <div style={{ marginBottom: 20 }}>
                <h3>{t('sellerDashboard')} 📊</h3>
                <p className="text-sm text-muted">{t('hello')}, {currentUser?.name || 'Seller'}</p>
            </div>

            {/* Subscription Banner */}
            <SubscriptionBanner
                daysRemaining={getTrialDaysRemaining()}
                isTrial={isTrialActive()}
                onSubscribe={onSubscription}
            />

            {/* Stats Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 14,
                marginTop: 20,
            }} className="stagger">
                <div className="card" style={{
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, var(--purple-50), var(--peach-100))',
                    border: '1px solid var(--purple-100)',
                }}>
                    <ShoppingCart size={24} color="var(--purple-600)" />
                    <h2 style={{ marginTop: 8, color: 'var(--purple-700)' }}>{sellerOrders.length}</h2>
                    <p className="text-sm text-muted">{t('totalOrders')}</p>
                </div>

                <div className="card" style={{
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, var(--gold-100), var(--peach-100))',
                    border: '1px solid var(--gold-200)',
                }}>
                    <IndianRupee size={24} color="var(--success)" />
                    <h2 style={{ marginTop: 8, color: 'var(--success)' }}>₹{totalEarnings.toLocaleString()}</h2>
                    <p className="text-sm text-muted">{t('earnings')}</p>
                </div>

                <div className="card" style={{
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #ECFDF5, #D1FAE5)',
                    border: '1px solid #A7F3D0',
                }}>
                    <Eye size={24} color="var(--success)" />
                    <h2 style={{ marginTop: 8, color: 'var(--success)' }}>342</h2>
                    <p className="text-sm text-muted">{t('totalViews')}</p>
                </div>

                <div className="card" style={{
                    textAlign: 'center',
                    background: 'linear-gradient(135deg, #FDF4FF, #F5D0FE)',
                    border: '1px solid #E9D5FF',
                }}>
                    <TrendingUp size={24} color="var(--purple-500)" />
                    <h2 style={{ marginTop: 8, color: 'var(--purple-500)' }}>+23%</h2>
                    <p className="text-sm text-muted">Growth</p>
                </div>
            </div>

            {/* Quick Actions */}
            <div style={{ marginTop: 24, marginBottom: 12 }}>
                <h4>Quick Actions</h4>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onAddProduct?.()}>
                    <Plus size={20} /> {t('addProduct')}
                </button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onViewOrders}>
                    <Package size={20} /> {t('orders')}
                </button>
            </div>

            {/* My Products Section */}
            <div style={{ marginTop: 24, marginBottom: 12 }}>
                <h4>My Products ({myProducts.length})</h4>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="stagger">
                {myProducts.map(prod => (
                    <div key={prod._id || prod.id} className="card" style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: 12,
                        gap: 12
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
                            <div style={{
                                width: 48,
                                height: 48,
                                borderRadius: 'var(--radius-md)',
                                background: 'var(--accent-gradient-light)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 24,
                                flexShrink: 0
                            }}>
                                {prod.images && prod.images[0] ? (
                                    <img src={prod.images[0]} alt={prod.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                                ) : '📦'}
                            </div>
                            <div style={{ minWidth: 0, flex: 1 }}>
                                <h5 style={{ margin: 0, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{prod.name}</h5>
                                <span style={{ fontSize: 13, color: 'var(--success)', fontWeight: 600 }}>₹{prod.price}</span>
                                <span className="text-muted" style={{ fontSize: 11, marginLeft: 8 }}>· {prod.category}</span>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                            <button
                                className="btn btn-sm btn-outline"
                                onClick={() => onAddProduct?.(prod)}
                                style={{ padding: '6px 12px', fontSize: 12, height: 'auto' }}
                            >
                                Edit
                            </button>
                            <button
                                className="btn btn-sm"
                                onClick={() => {
                                    if (window.confirm(`Are you sure you want to delete "${prod.name}"?`)) {
                                        deleteProduct(prod._id || prod.id)
                                            .then(() => alert("Product deleted successfully."))
                                            .catch(err => alert("Failed to delete product: " + err.message));
                                    }
                                }}
                                style={{ padding: '6px 12px', fontSize: 12, height: 'auto', background: '#fee2e2', color: '#ef4444', border: '1px solid #fca5a5' }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
                {myProducts.length === 0 && (
                    <div className="card" style={{ padding: 24, textAlign: 'center', color: 'var(--text-tertiary)' }}>
                        <p style={{ fontSize: 32, marginBottom: 8 }}>🛍️</p>
                        <p>No products listed yet.</p>
                        <p style={{ fontSize: 12 }}>Click "Add Product" above to create your first listing.</p>
                    </div>
                )}
            </div>

            {/* Recent Orders */}
            <div style={{ marginTop: 24, marginBottom: 12 }}>
                <h4>{t('recentOrders')}</h4>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="stagger">
                {sellerOrders.slice(0, 3).map(order => (
                    <OrderCard key={order.id || order._id} order={order} isSellerView={true} />
                ))}
            </div>
        </div>
    );
}
