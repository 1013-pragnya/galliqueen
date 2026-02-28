import React from 'react';
import { Clock, IndianRupee, Package, Truck, CheckCircle } from 'lucide-react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function OrderCard({ order, detailed, isSellerView }) {
    const updateOrderStatus = useMutation(api.orders.updateOrderStatus);
    const statusColors = {
        PLACED: { bg: 'var(--warning-bg)', color: 'var(--warning)', label: '⏳ Placed' },
        CONFIRMED: { bg: 'var(--purple-50)', color: 'var(--purple-600)', label: '📦 Confirmed' },
        SHIPPED: { bg: 'var(--gold-100)', color: 'var(--gold-700)', label: '🚚 Shipped' },
        DELIVERED: { bg: 'var(--success-bg)', color: 'var(--success)', label: '✅ Delivered' },
        COMPLETED: { bg: 'var(--purple-100)', color: 'var(--purple-700)', label: '🎉 Completed' },
        CANCELLED: { bg: 'var(--error-bg)', color: 'var(--error)', label: '❌ Cancelled' },
    };

    const st = statusColors[order.orderStatus] || statusColors.PLACED;

    const handleUpdateStatus = async (newStatus) => {
        try {
            await updateOrderStatus({ orderId: order._id, newStatus });
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Could not update order status.");
        }
    };

    return (
        <div className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 10 }}>
                <div>
                    <h4 style={{ fontSize: 14 }}>{order.sellerName || order.customerName}</h4>
                    <p className="text-xs text-muted" style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                        <Clock size={10} /> {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </p>
                </div>
                <span className="badge" style={{ background: st.bg, color: st.color }}>
                    {st.label}
                </span>
            </div>

            {detailed && (
                <div style={{ marginBottom: 10, padding: '8px 0', borderTop: '1px solid var(--purple-100)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0' }}>
                        <span>Item Total</span>
                        <span style={{ fontWeight: 600 }}>₹{order.totalAmount - (order.shippingCharge || 0)}</span>
                    </div>
                    {order.shippingCharge > 0 && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0' }}>
                            <span style={{ color: 'var(--text-secondary)' }}>Shipping ({order.deliveryType})</span>
                            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>₹{order.shippingCharge}</span>
                        </div>
                    )}
                </div>
            )}

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 8,
                borderTop: detailed ? 'none' : '1px solid var(--purple-100)',
            }}>
                <span className="text-sm text-muted">Order #{order.orderId ? order.orderId.slice(-6) : 'N/A'}</span>
                <span style={{ fontWeight: 700, color: 'var(--purple-700)', display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IndianRupee size={14} /> {order.totalAmount}
                </span>
            </div>

            {/* Seller Actions */}
            {isSellerView && order.orderStatus !== 'DELIVERED' && order.orderStatus !== 'CANCELLED' && order.orderStatus !== 'COMPLETED' && (
                <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                    {order.orderStatus === 'PLACED' && (
                        <button className="btn btn-primary" style={{ flex: 1, padding: '8px', fontSize: 13 }} onClick={() => handleUpdateStatus('CONFIRMED')}>
                            <Package size={16} style={{ marginRight: 6 }} /> Confirm Order
                        </button>
                    )}
                    {order.orderStatus === 'CONFIRMED' && (
                        <button className="btn btn-gold" style={{ flex: 1, padding: '8px', fontSize: 13 }} onClick={() => handleUpdateStatus('SHIPPED')}>
                            <Truck size={16} style={{ marginRight: 6 }} /> Mark Shipped
                        </button>
                    )}
                    {order.orderStatus === 'SHIPPED' && (
                        <button className="btn btn-outline" style={{ flex: 1, padding: '8px', fontSize: 13, color: 'var(--success)', borderColor: 'var(--success)' }} onClick={() => handleUpdateStatus('DELIVERED')}>
                            <CheckCircle size={16} style={{ marginRight: 6 }} /> Mark Delivered
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
