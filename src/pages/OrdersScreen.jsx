import React from 'react';
import Header from '../components/Header';
import OrderCard from '../components/OrderCard';
import { useApp } from '../context/AppContext';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function OrdersScreen({ onBack }) {
    const { currentUser, role } = useApp();
    const isSeller = role === 'seller';

    // Fetch orders based on role
    const orders = useQuery(
        isSeller ? api.orders.getSellerOrders : api.orders.getCustomerOrders,
        { userId: currentUser?.uid }
    );
    return (
        <div className="page">
            <Header title="My Orders 📦" onBack={onBack} />

            <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto' }}>
                {['All', 'Processing', 'Delivered', 'Completed'].map((status, i) => (
                    <button key={status} style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: 13,
                        fontWeight: 600,
                        background: i === 0 ? 'var(--purple-700)' : 'var(--bg-input)',
                        color: i === 0 ? 'white' : 'var(--text-secondary)',
                        whiteSpace: 'nowrap',
                    }}>
                        {status}
                    </button>
                ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} className="stagger">
                {orders === undefined ? (
                    <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>
                        <span className="spinner" style={{ width: 32, height: 32, borderWidth: 3 }} />
                        <p style={{ marginTop: 12 }}>Loading orders...</p>
                    </div>
                ) : orders.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>
                        <p style={{ fontSize: 36 }}>📦</p>
                        <p>No orders found.</p>
                    </div>
                ) : (
                    orders.map(order => (
                        <OrderCard key={order._id} order={order} detailed isSellerView={isSeller} />
                    ))
                )}
            </div>
        </div>
    );
}
