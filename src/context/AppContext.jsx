import React, { createContext, useContext, useEffect, useState } from 'react';
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SELLERS, PRODUCTS, SAMPLE_ORDERS } from '../data/mockData';

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
    // Auth state - instead of Firebase User, we store the Convex User ID locally
    const [userId, setUserId] = useState(() => localStorage.getItem("galliqueen_userId"));
    const [authLoading, setAuthLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [role, setRole] = useState(null);
    const [originalRole, setOriginalRole] = useState(null);
    const [phone, setPhone] = useState('');
    const [userName, setUserName] = useState('User');
    const [otpSent, setOtpSent] = useState(false);
    const [kycVerified, setKycVerified] = useState(false);

    // Location
    const [locationGranted, setLocationGranted] = useState(false);
    const [userLocation, setUserLocation] = useState({ city: 'Hyderabad', lat: 17.385, lng: 78.4867 });

    // Subscription
    const [subscription, setSubscription] = useState({
        isActive: true,
        isTrial: true,
        daysLeft: 90,
        startDate: new Date(),
        trialEndDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    });

    // Data from Convex (falls back to mock)
    const [sellers, setSellers] = useState(SELLERS);
    const [products, setProducts] = useState(PRODUCTS);
    const [orders, setOrders] = useState(SAMPLE_ORDERS);

    // Convex API hooks
    const sendOtpMutation = useMutation(api.auth.sendOtp);
    const verifyOtpMutation = useMutation(api.auth.verifyOtp);
    const updateRole = useMutation(api.users.updateRole);
    const verifyKycMutation = useMutation(api.users.verifyKyc);
    const activateUserSubscription = useMutation(api.users.activateSubscription);
    const checkUserSubscription = useMutation(api.users.checkSubscription);
    const addProductMutation = useMutation(api.products.addProduct);

    // Auto-fetch user from Convex based on saved ID
    const convexUser = useQuery(api.users.getUser, userId ? { id: userId } : "skip");

    useEffect(() => {
        // Initial load finish
        if (!userId) {
            setAuthLoading(false);
            return;
        }

        if (convexUser !== undefined) {
            setAuthLoading(false);
            if (convexUser) {
                setRole(convexUser.role);
                setOriginalRole(convexUser.role);
                setPhone(convexUser.phone || '');
                setUserName(convexUser.name || 'User');
                setKycVerified(convexUser.kycVerified || false);

                // Only consider the user "logged in" (past role selection) if they have a role
                if (convexUser.role) {
                    setIsLoggedIn(true);
                } else {
                    setIsLoggedIn(false);
                }

                setLocationGranted(true);

                if (convexUser.role === 'seller') {
                    const now = Date.now();
                    // If the subscription has expired in time but not updated in DB, trigger mutation
                    if (convexUser.subscriptionExpiryDate < now && convexUser.subscriptionStatus !== "EXPIRED") {
                        checkUserSubscription({ id: convexUser._id }).catch(console.error);
                    }

                    setSubscription(prev => ({
                        ...prev,
                        status: convexUser.subscriptionStatus || "FREE",
                        isActive: convexUser.subscriptionStatus !== "EXPIRED",
                        expiryDate: new Date(convexUser.subscriptionExpiryDate),
                        startDate: new Date(convexUser.subscriptionStartDate),
                    }));
                }
            } else {
                // User not found in DB but ID in local storage -> clear it
                logout();
            }
        }
    }, [convexUser, userId]);

    // Setup Mock SMS via Convex
    const sendOtp = async (phoneNumber) => {
        try {
            await sendOtpMutation({ phone: phoneNumber });
            setPhone(phoneNumber);
            setOtpSent(true);
            return true;
        } catch (error) {
            console.error('Error sending Mock OTP:', error);
            throw new Error(error.message || 'Failed to send OTP');
        }
    };

    const verifyOtp = async (otp) => {
        try {
            const uid = await verifyOtpMutation({ phone, otp });
            setUserId(uid);
            localStorage.setItem("galliqueen_userId", uid);
            setOtpSent(false);
            return true;
        } catch (error) {
            console.error('Error verifying OTP:', error);
            throw new Error('Invalid OTP. Please enter 123456.');
        }
    };

    // Save user profile + role to Convex
    const selectRole = async (selectedRole) => {
        setRole(selectedRole);
        setOriginalRole(selectedRole);
        setIsLoggedIn(true);

        if (userId) {
            try {
                await updateRole({
                    id: userId,
                    role: selectedRole,
                    name: userName,
                });
            } catch (err) {
                console.error('Error saving user profile to Convex:', err);
            }
        }
    };

    // Mock Aadhar verification
    const verifyAadhar = async (aadharNumber, simulatedOtp) => {
        setKycVerified(true);
        if (userId) {
            try {
                await verifyKycMutation({ id: userId });
            } catch (err) {
                console.error("Failed to save KYC status:", err);
            }
        }
        return true;
    };

    // Mock Activation API
    const activateSubscription = async () => {
        if (!userId) return false;
        try {
            await activateUserSubscription({ id: userId });
            return true;
        } catch (error) {
            console.error("Error activating subscription", error);
        }
        return false;
    };

    const grantLocation = () => {
        setLocationGranted(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setUserLocation({
                        city: 'Hyderabad',
                        lat: pos.coords.latitude,
                        lng: pos.coords.longitude,
                    });
                },
                () => console.log('Location denied, using default'),
            );
        }
    };

    // Add product to Convex
    const addProduct = async (product) => {
        if (userId) {
            try {
                await addProductMutation({
                    name: product.name,
                    description: product.description,
                    price: parseFloat(product.price) || 0,
                    images: product.images || [],
                    category: product.category || "Uncategorized",
                    weight: parseFloat(product.weight) || 500,
                    deliveryType: product.deliveryType || "PLATFORM",
                    sellerPincode: userLocation.pincode || "500001",
                    sellerId: userId,
                    sellerName: userName,
                });
                return true;
            } catch (err) {
                console.error('Error adding product:', err);
                throw err;
            }
        }
        return false;
    };

    // Logout
    const logout = async () => {
        localStorage.removeItem("galliqueen_userId");
        setUserId(null);
        setIsLoggedIn(false);
        setRole(null);
        setOriginalRole(null);
        setPhone('');
        setOtpSent(false);
        setLocationGranted(false);
        setKycVerified(false);
    };

    // Switch Role locally
    const switchRole = () => {
        setRole(prev => prev === 'seller' ? 'buyer' : 'seller');
    };

    // Backwards-compatible computed values
    const currentUser = {
        uid: userId || 'mock-user',
        name: userName,
        phone: phone,
        role: role,
        kycVerified: kycVerified,
    };

    const location = userLocation;

    const getTrialDaysRemaining = () => {
        const now = new Date();
        const end = subscription.expiryDate || new Date();
        const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
        return Math.max(0, diff);
    };

    const isTrialActive = () => {
        return subscription.status === "FREE";
    };

    const canAddProduct = () => {
        return subscription.isActive;
    };

    const value = {
        // Auth
        isLoggedIn, role, originalRole, phone, userName, otpSent, kycVerified,
        authLoading, currentUser, hasSession: !!userId,
        sendOtp, verifyOtp, selectRole, logout, verifyAadhar, switchRole,
        // Location
        locationGranted, userLocation, location, grantLocation,
        // Subscription
        subscription, getTrialDaysRemaining, isTrialActive, canAddProduct,
        activateSubscription,
        // Data
        sellers, products, orders,
        addProduct,
    };

    if (authLoading) {
        return (
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                height: '100dvh', background: 'var(--cream)',
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 40 }}>👑</div>
                    <p style={{ color: 'var(--purple-600)', fontWeight: 600, marginTop: 8 }}>Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}
