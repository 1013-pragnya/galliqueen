import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { useAction, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { MapPin, Truck, CreditCard, CheckCircle, Package } from 'lucide-react';
import PaymentModal from '../components/PaymentModal';

export default function CheckoutScreen({ product, seller, onBack, onComplete }) {
    const { currentUser } = useApp();
    const { t } = useLanguage();

    const [pincode, setPincode] = useState('');
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('PREPAID'); // PREPAID or COD
    const [shippingDetails, setShippingDetails] = useState(null);
    const [isLoadingRates, setIsLoadingRates] = useState(false);
    const [isPlacingOrder, setIsPlacingOrder] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [orderDone, setOrderDone] = useState(false);

    const calculateShipping = useAction(api.orders.calculateShipping);
    const createOrder = useMutation(api.orders.createOrder);

    // Auto-calculate rates when pincode is valid (6 digits) and method changes
    useEffect(() => {
        if (product.deliveryType === 'SELF') {
            setShippingDetails({ totalShipping: 0, isSelf: true });
            return;
        }

        if (pincode.length === 6) {
            fetchRates();
        } else {
            setShippingDetails(null);
        }
    }, [pincode, paymentMethod]);

    const fetchRates = async () => {
        setIsLoadingRates(true);
        try {
            const rates = await calculateShipping({
                sellerPincode: product.sellerPincode || seller.pincode || "500001", // fallback for mock
                customerPincode: pincode,
                weight: product.weight || 500,
                paymentMethod: paymentMethod,
            });
            setShippingDetails(rates);
        } catch (error) {
            console.error("Failed to calculate shipping", error);
            alert("Error calculating shipping. Please check pincode.");
        } finally {
            setIsLoadingRates(false);
        }
    };

    const handlePlaceOrderClick = () => {
        if (!address || !pincode) {
            alert("Please enter full address and pincode");
            return;
        }

        // For COD, we require phone verification (assuming true for now if logged in)
        if (paymentMethod === 'COD' && !currentUser.kycVerified && false) { // Assuming KYC isn't strict customer phone verification for now
            alert("Please verify your phone number to use COD");
            return;
        }

        if (paymentMethod === 'PREPAID') {
            setShowPaymentModal(true);
        } else {
            executeOrder();
        }
    };

    const executeOrder = async () => {
        setIsPlacingOrder(true);
        try {
            await createOrder({
                sellerId: product.sellerId || seller.id, // Fallback for mock compatibility
                customerId: currentUser.uid,
                productId: product._id || `mock-${product.id}`,
                deliveryType: product.deliveryType || 'SELF',
                paymentMethod: paymentMethod,
                shippingCharge: shippingDetails?.totalShipping || 0,
                customerLocation: {
                    address,
                    pincode,
                    city: "Customer City", // Could be reverse geocoded
                    state: "Customer State",
                }
            });
            setOrderDone(true);
            setTimeout(() => {
                onComplete();
            }, 2000);
        } catch (error) {
            console.error("Order creation failed", error);
            alert("Failed to place order.");
        } finally {
            setIsPlacingOrder(false);
            setShowPaymentModal(false);
        }
    };

    const totalAmount = product.price + (shippingDetails?.totalShipping || 0);

    if (orderDone) {
        return (
            <div className="page-full" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={64} color="var(--success)" className="animate-scale-in" />
                <h2 style={{ marginTop: 16 }}>Order Placed!</h2>
                <p className="text-muted">Seller will be notified.</p>
            </div>
        );
    }

    return (
        <div className="page" style={{ paddingBottom: 150, background: 'var(--bg-secondary)' }}>
            <Header title="Checkout" onBack={onBack} />

            <div className="stagger" style={{ maxWidth: 400, margin: '0 auto' }}>
                {/* Product Summary */}
                <div className="card animate-pop-in" style={{
                    display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24,
                    background: 'var(--accent-gradient-light)', border: 'none',
                    position: 'relative', overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', top: -20, right: -20, opacity: 0.1, transform: 'rotate(15deg)' }}>
                        <Package size={120} />
                    </div>
                    <div style={{
                        width: 72, height: 72, borderRadius: 16, background: 'var(--bg-card)',
                        boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32
                    }}>
                        📦
                    </div>
                    <div style={{ zIndex: 1 }}>
                        <h4 style={{ margin: 0, fontSize: 18, color: 'var(--purple-900)' }}>{product.name}</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                            <p style={{ color: 'var(--purple-700)', fontSize: 16, fontWeight: 700, margin: 0 }}>₹{product.price}</p>
                            <span className="badge badge-purple" style={{ fontSize: 10 }}>Qty: 1</span>
                        </div>
                    </div>
                </div>

                {/* Delivery address */}
                <h4 style={{ marginBottom: 12, fontSize: 16, color: 'var(--text-secondary)' }}>Delivery Details</h4>
                <div className="card animate-pop-in" style={{ marginBottom: 24, padding: 20 }}>
                    <div className="input-group">
                        <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <MapPin size={16} color="var(--purple-500)" /> Pincode
                        </label>
                        <input
                            className="input"
                            maxLength={6}
                            type="tel"
                            placeholder="6-digit Pincode"
                            value={pincode}
                            onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                            style={{ fontSize: 20, letterSpacing: 2, background: 'var(--purple-50)' }}
                        />
                    </div>
                    <div className="input-group" style={{ marginTop: 16 }}>
                        <label>Full Address</label>
                        <textarea
                            className="input"
                            rows={3}
                            placeholder="House No, Street, Landmark..."
                            value={address}
                            onChange={e => setAddress(e.target.value)}
                            style={{ background: 'var(--purple-50)', resize: 'none' }}
                        />
                    </div>
                </div>

                {/* Payment Method */}
                <h4 style={{ marginBottom: 12, fontSize: 16, color: 'var(--text-secondary)' }}>Payment Method</h4>
                <div className="animate-pop-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
                    <button
                        onClick={() => setPaymentMethod('PREPAID')}
                        className={`interactive-card ${paymentMethod === 'PREPAID' ? 'active' : ''}`}
                        style={{
                            padding: '20px 12px', height: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                            borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)',
                            border: paymentMethod === 'PREPAID' ? '2px solid var(--purple-500)' : '2px solid transparent',
                            boxShadow: paymentMethod === 'PREPAID' ? 'var(--shadow-glow)' : 'var(--shadow-sm)',
                            color: paymentMethod === 'PREPAID' ? 'var(--purple-700)' : 'var(--text-secondary)'
                        }}
                    >
                        <div style={{
                            width: 48, height: 48, borderRadius: '50%',
                            background: paymentMethod === 'PREPAID' ? 'var(--purple-100)' : 'var(--bg-input)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <CreditCard size={24} color={paymentMethod === 'PREPAID' ? 'var(--purple-600)' : 'var(--text-tertiary)'} />
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 15 }}>Pay Now</span>
                    </button>
                    <button
                        onClick={() => setPaymentMethod('COD')}
                        className={`interactive-card ${paymentMethod === 'COD' ? 'active' : ''}`}
                        style={{
                            padding: '20px 12px', height: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                            borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)',
                            border: paymentMethod === 'COD' ? '2px solid var(--purple-500)' : '2px solid transparent',
                            boxShadow: paymentMethod === 'COD' ? 'var(--shadow-glow)' : 'var(--shadow-sm)',
                            color: paymentMethod === 'COD' ? 'var(--purple-700)' : 'var(--text-secondary)'
                        }}
                    >
                        <div style={{
                            width: 48, height: 48, borderRadius: '50%',
                            background: paymentMethod === 'COD' ? 'var(--purple-100)' : 'var(--bg-input)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Truck size={24} color={paymentMethod === 'COD' ? 'var(--purple-600)' : 'var(--text-tertiary)'} />
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 15 }}>Cash on Delivery</span>
                    </button>
                </div>

                {/* Order Summary */}
                <h4 style={{ marginBottom: 12, fontSize: 16, color: 'var(--text-secondary)' }}>Order Summary</h4>
                <div className="card animate-pop-in" style={{ padding: '24px 20px', background: 'var(--bg-card)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 15 }}>
                        <span style={{ color: 'var(--text-secondary)' }}>Items Total</span>
                        <span style={{ fontWeight: 500 }}>₹{product.price}</span>
                    </div>

                    {product.deliveryType === 'SELF' ? (
                        <div style={{ padding: '12px 0', borderTop: '1px dashed var(--purple-100)', borderBottom: '1px dashed var(--purple-100)', marginBottom: 16 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15 }}>
                                <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <CheckCircle size={14} /> Delivery (Self)
                                </span>
                                <span style={{ color: 'var(--success)', fontWeight: 600 }}>Free</span>
                            </div>
                            <p style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 6, lineHeight: 1.4 }}>
                                Seller handles delivery. GalliQueen is not responsible.
                            </p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, padding: '12px 0', borderTop: '1px dashed var(--purple-100)', borderBottom: '1px dashed var(--purple-100)', fontSize: 15 }}>
                            <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                                Shipping <span className="badge badge-purple" style={{ fontSize: 10, padding: '2px 6px' }}>Delhivery</span>
                            </span>
                            {isLoadingRates ? (
                                <span className="spinner" style={{ width: 16, height: 16, borderWidth: 2, borderColor: 'var(--purple-300)', borderTopColor: 'var(--purple-600)' }} />
                            ) : shippingDetails ? (
                                <span style={{ fontWeight: 500 }}>₹{shippingDetails.totalShipping}</span>
                            ) : (
                                <span style={{ fontSize: 13, color: 'var(--error)', background: 'var(--error-bg)', padding: '2px 8px', borderRadius: 12 }}>Enter Pincode</span>
                            )}
                        </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                        <span style={{ fontSize: 16, color: 'var(--text-secondary)' }}>Grand Total</span>
                        <span style={{ fontSize: 24, fontWeight: 800, color: 'var(--purple-900)' }}>₹{totalAmount}</span>
                    </div>
                </div>
            </div>

            <div className="glass-panel" style={{
                position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                width: '100%', maxWidth: 'var(--max-width)', padding: '16px 20px',
                zIndex: 10, display: 'flex', gap: 16, alignItems: 'center',
                borderTopLeftRadius: 24, borderTopRightRadius: 24,
                boxShadow: '0 -4px 24px rgba(0,0,0,0.06)'
            }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Total to pay</span>
                    <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--purple-900)' }}>₹{totalAmount}</span>
                </div>
                <button
                    className="btn btn-primary"
                    style={{ flex: 2, boxShadow: 'var(--shadow-glow)' }}
                    onClick={handlePlaceOrderClick}
                    disabled={isPlacingOrder || isLoadingRates || (product.deliveryType !== 'SELF' && !shippingDetails)}
                >
                    {isPlacingOrder ? "Processing..." : paymentMethod === 'PREPAID' ? "Pay Securely" : "Place Order"}
                </button>
            </div>

            {showPaymentModal && (
                <PaymentModal
                    amount={totalAmount}
                    onSuccess={executeOrder}
                    onClose={() => setShowPaymentModal(false)}
                    purpose="checkout"
                />
            )}
        </div>
    );
}
