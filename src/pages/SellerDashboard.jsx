import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { SAMPLE_ORDERS } from '../data/mockData';
import SubscriptionBanner from '../components/SubscriptionBanner';
import OrderCard from '../components/OrderCard';
import { Package, IndianRupee, ShoppingCart, Plus, TrendingUp, Eye } from 'lucide-react';

export default function SellerDashboard({ onAddProduct, onViewOrders, onSubscription }) {
    const { currentUser, getTrialDaysRemaining, isTrialActive } = useApp();
    const { t } = useLanguage();

    const sellerOrders = SAMPLE_ORDERS;
    const totalEarnings = sellerOrders.reduce((sum, o) => sum + o.total, 0);

    return (
        <div className="page">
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
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={onAddProduct}>
                    <Plus size={20} /> {t('addProduct')}
                </button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onViewOrders}>
                    <Package size={20} /> {t('orders')}
                </button>
            </div>

            {/* Recent Orders */}
            <div style={{ marginTop: 24, marginBottom: 12 }}>
                <h4>{t('recentOrders')}</h4>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} className="stagger">
                {sellerOrders.slice(0, 3).map(order => (
                    <OrderCard key={order.id} order={order} />
                ))}
            </div>
        </div>
    );
}
