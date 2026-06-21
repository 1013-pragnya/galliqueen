import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { 
    onAuthStateChanged, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut,
    sendPasswordResetEmail,
    RecaptchaVerifier,
    signInWithPhoneNumber
} from "firebase/auth";
import { 
    doc, 
    getDoc, 
    getDocs,
    setDoc, 
    updateDoc, 
    deleteDoc,
    collection, 
    addDoc, 
    onSnapshot, 
    query, 
    where, 
    orderBy, 
    limit
} from "firebase/firestore";
import { SELLERS, PRODUCTS, SAMPLE_ORDERS } from '../data/mockData';

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
    // Auth state - store the user ID locally
    const [userId, setUserId] = useState(() => localStorage.getItem("galliqueen_userId"));
    const [authLoading, setAuthLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [role, setRole] = useState(null);
    const [originalRole, setOriginalRole] = useState(null);
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [userName, setUserName] = useState('User');
    const [kycVerified, setKycVerified] = useState(false);
    const [kycStatus, setKycStatus] = useState('unverified');
    const [accountStatus, setAccountStatus] = useState('active');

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

    // Data synced from Firestore (falls back to mock if empty)
    const [sellers, setSellers] = useState(SELLERS);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [messages, setMessages] = useState([]);

    // ── Firestore Sellers Listener ──
    useEffect(() => {
        const qSellers = query(collection(db, "sellers"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(qSellers, (snapshot) => {
            const list = [];
            snapshot.forEach((doc) => {
                list.push({ _id: doc.id, id: doc.id, ...doc.data() });
            });
            if (list.length === 0) {
                setSellers(SELLERS);
            } else {
                setSellers(list);
            }
        }, (err) => {
            console.error("Sellers subscription error:", err);
            setSellers(SELLERS);
        });

        return () => unsubscribe();
    }, []);

    // ── Firestore Seeding ──
    useEffect(() => {
        const seedMockData = async () => {
            try {
                // Seed mock products if empty
                const prodRef = collection(db, "products");
                const prodSnap = await getDocs(query(prodRef, limit(1)));
                if (prodSnap.empty) {
                    console.log("Firestore products empty, seeding mock products...");
                    for (const p of PRODUCTS) {
                        const newP = { ...p, available: true, createdAt: Date.now() };
                        delete newP.id;
                        delete newP._id;
                        await addDoc(collection(db, "products"), newP);
                    }
                }
            } catch (err) {
                console.warn("Firestore seeding skipped or failed:", err);
            }
        };
        seedMockData();
    }, []);

    // ── Firebase Auth Lifecycle ──
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                setUserId(user.uid);
                localStorage.setItem("galliqueen_userId", user.uid);
                setIsLoggedIn(true);

                // Fetch user or seller profile
                try {
                    // Check if seller profile exists
                    const sellerDoc = await getDoc(doc(db, "sellers", user.uid));
                    if (sellerDoc.exists()) {
                        const sellerData = sellerDoc.data();
                        setRole("seller");
                        setOriginalRole("seller");
                        setEmail(sellerData.email || user.email || '');
                        setPhone(sellerData.mobileNumber || '');
                        setUserName(sellerData.fullName || 'Seller');
                        setKycVerified(sellerData.kycStatus === 'verified');
                        setKycStatus(sellerData.kycStatus || 'pending');
                        setAccountStatus(sellerData.accountStatus || 'pending');

                        const expiry = sellerData.subscriptionExpiryDate || Date.now();
                        setSubscription({
                            isActive: expiry > Date.now(),
                            isTrial: sellerData.subscriptionStatus === "FREE",
                            daysLeft: Math.max(0, Math.ceil((expiry - Date.now()) / (1000 * 60 * 60 * 24))),
                            startDate: new Date(sellerData.subscriptionStartDate || Date.now()),
                            trialEndDate: new Date(expiry),
                        });
                    } else {
                        // Otherwise customer/buyer profile
                        const userDoc = await getDoc(doc(db, "users", user.uid));
                        if (userDoc.exists()) {
                            const userData = userDoc.data();
                            setRole(userData.role || 'buyer');
                            setOriginalRole(userData.role || 'buyer');
                            setEmail(userData.email || user.email || '');
                            setPhone(userData.phone || '');
                            setUserName(userData.name || 'User');
                            setKycVerified(userData.kycVerified || false);
                            setKycStatus(userData.kycStatus || 'unverified');
                            setAccountStatus(userData.accountStatus || 'active');
                        } else {
                            // Create default buyer profile if new user
                            const defaultProfile = {
                                email: user.email || '',
                                name: user.email ? user.email.split('@')[0] : 'User',
                                role: 'buyer',
                                kycVerified: false,
                                kycStatus: 'unverified',
                                accountStatus: 'active',
                                subscriptionStatus: 'FREE',
                                subscriptionStartDate: Date.now(),
                                subscriptionExpiryDate: Date.now(),
                            };
                            await setDoc(doc(db, "users", user.uid), defaultProfile);
                            setRole('buyer');
                            setOriginalRole('buyer');
                            setEmail(user.email || '');
                            setUserName(defaultProfile.name);
                            setKycVerified(false);
                            setKycStatus('unverified');
                            setAccountStatus('active');
                        }
                    }
                    setLocationGranted(true);
                } catch (error) {
                    console.error("Error loading profile from Firestore:", error);
                }
            } else {
                setUserId(null);
                setIsLoggedIn(false);
                setRole(null);
                setOriginalRole(null);
                setEmail('');
                setPhone('');
                setUserName('User');
                setKycVerified(false);
                setKycStatus('unverified');
                setAccountStatus('active');
            }
            setAuthLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // ── Firestore Products Listener ──
    useEffect(() => {
        const qProducts = query(collection(db, "products"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(qProducts, (snapshot) => {
            const list = [];
            snapshot.forEach((doc) => {
                list.push({ _id: doc.id, id: doc.id, ...doc.data() });
            });
            if (list.length === 0) {
                setProducts(PRODUCTS);
            } else {
                setProducts(list);
            }
        }, (err) => {
            console.error("Products subscription error:", err);
            setProducts(PRODUCTS);
        });

        return () => unsubscribe();
    }, []);

    // ── Firestore Orders Listener ──
    useEffect(() => {
        if (!userId || !role) {
            setOrders([]);
            return;
        }

        const roleField = role === 'seller' ? 'sellerId' : 'customerId';
        const qOrders = query(
            collection(db, "orders"),
            where(roleField, "==", userId),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(qOrders, (snapshot) => {
            const list = [];
            snapshot.forEach((doc) => {
                list.push({ _id: doc.id, id: doc.id, ...doc.data() });
            });
            setOrders(list);
        }, (err) => {
            console.error("Orders subscription error:", err);
        });

        return () => unsubscribe();
    }, [userId, role]);

    // ── Firestore Messages Listener ──
    useEffect(() => {
        if (!userId) {
            setMessages([]);
            return;
        }

        const qMessages = query(
            collection(db, "messages"),
            where("userId", "==", userId),
            orderBy("timestamp", "asc")
        );

        const unsubscribe = onSnapshot(qMessages, (snapshot) => {
            const list = [];
            snapshot.forEach((doc) => {
                list.push({ _id: doc.id, id: doc.id, ...doc.data() });
            });
            setMessages(list);
        }, (err) => {
            console.error("Messages subscription error:", err);
        });

        return () => unsubscribe();
    }, [userId]);

    // ── Email/Password Authentication ──
    const login = async (emailInput, passwordInput) => {
        const emailLower = emailInput.trim().toLowerCase();
        try {
            const userCredential = await signInWithEmailAndPassword(auth, emailLower, passwordInput);
            setUserId(userCredential.user.uid);
            localStorage.setItem("galliqueen_userId", userCredential.user.uid);
            setEmail(emailLower);
            return true;
        } catch (error) {
            console.error('Firebase login error:', error);
            throw new Error(error.message || 'Failed to login');
        }
    };

    const register = async (emailInput, passwordInput) => {
        const emailLower = emailInput.trim().toLowerCase();
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, emailLower, passwordInput);
            const uid = userCredential.user.uid;
            
            // Create default buyer profile
            const defaultProfile = {
                email: emailLower,
                name: emailLower.split('@')[0],
                role: 'buyer',
                kycVerified: false,
                kycStatus: 'unverified',
                accountStatus: 'active',
                subscriptionStatus: 'FREE',
                subscriptionStartDate: Date.now(),
                subscriptionExpiryDate: Date.now(),
            };
            await setDoc(doc(db, "users", uid), defaultProfile);

            setUserId(uid);
            localStorage.setItem("galliqueen_userId", uid);
            setEmail(emailLower);
            return true;
        } catch (error) {
            console.error('Firebase register error:', error);
            throw new Error(error.message || 'Failed to sign up');
        }
    };

    // ── Seller Authentication ──
    const registerSeller = async (fullName, shopName, emailInput, mobileNumber, passwordInput) => {
        const emailLower = emailInput.trim().toLowerCase();
        try {
            // Check if seller already exists in Firestore by query
            const sellersRef = collection(db, "sellers");
            const q = query(sellersRef, where("email", "==", emailLower));
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                throw new Error("A seller account with this email already exists.");
            }

            // Create Firebase Auth Account
            const userCredential = await createUserWithEmailAndPassword(auth, emailLower, passwordInput);
            const uid = userCredential.user.uid;

            // Save to sellers collection
            const sellerProfile = {
                sellerId: uid,
                fullName,
                shopName,
                email: emailLower,
                mobileNumber,
                accountType: "seller",
                kycStatus: "pending",
                accountStatus: "pending",
                createdAt: Date.now(),
                subscriptionStatus: "FREE",
                subscriptionStartDate: Date.now(),
                subscriptionExpiryDate: Date.now() + 90 * 24 * 60 * 60 * 1000, // 90 days trial
            };
            await setDoc(doc(db, "sellers", uid), sellerProfile);

            return uid;
        } catch (err) {
            console.error('Error registering seller in Firebase:', err);
            throw err;
        }
    };

    const completeSellerLogin = (uid, emailInput, fullName) => {
        const emailLower = emailInput.trim().toLowerCase();
        setUserId(uid);
        localStorage.setItem("galliqueen_userId", uid);
        setEmail(emailLower);
        setUserName(fullName || emailLower.split('@')[0]);
        setRole('seller');
        setKycStatus('pending');
        setAccountStatus('pending');
        setIsLoggedIn(true);
    };

    const loginSeller = async (emailInput, passwordInput) => {
        const emailLower = emailInput.trim().toLowerCase();
        try {
            // Check if seller document exists in sellers collection
            const sellersRef = collection(db, "sellers");
            const q = query(sellersRef, where("email", "==", emailLower));
            const querySnapshot = await getDocs(q);
            
            if (querySnapshot.empty) {
                throw new Error("No seller account found with this email. Please sign up.");
            }

            const userCredential = await signInWithEmailAndPassword(auth, emailLower, passwordInput);
            setUserId(userCredential.user.uid);
            localStorage.setItem("galliqueen_userId", userCredential.user.uid);
            setEmail(emailLower);
            setRole('seller');
            setIsLoggedIn(true);
            return true;
        } catch (err) {
            console.error('Error logging in seller in Firebase:', err);
            throw err;
        }
    };

    // Save user profile + role
    const selectRole = async (selectedRole) => {
        setRole(selectedRole);
        setOriginalRole(selectedRole);
        setIsLoggedIn(true);

        if (userId) {
            try {
                const docRef = doc(db, selectedRole === 'seller' ? 'sellers' : 'users', userId);
                if (selectedRole === 'seller') {
                    await setDoc(docRef, {
                        sellerId: userId,
                        fullName: userName,
                        shopName: userName + "'s Shop",
                        email: email,
                        mobileNumber: phone || '',
                        accountType: "seller",
                        kycStatus: "pending",
                        accountStatus: "pending",
                        createdAt: Date.now(),
                        subscriptionStatus: "FREE",
                        subscriptionStartDate: Date.now(),
                        subscriptionExpiryDate: Date.now() + 90 * 24 * 60 * 60 * 1000
                    }, { merge: true });
                } else {
                    await updateDoc(doc(db, "users", userId), {
                        role: selectedRole,
                        name: userName,
                    });
                }
            } catch (err) {
                console.error('Error saving user profile to Firestore:', err);
            }
        }
    };

    // Verify KYC status
    const verifyAadhar = async (aadharNumber, simulatedOtp) => {
        setKycVerified(true);
        setKycStatus('verified');
        if (userId) {
            try {
                const docRef = doc(db, role === 'seller' ? 'sellers' : 'users', userId);
                await updateDoc(docRef, { kycVerified: true, kycStatus: 'verified' });
            } catch (err) {
                console.error("Failed to save KYC status to Firestore:", err);
            }
        }
        return true;
    };

    const activateSubscription = async () => {
        if (!userId) return false;
        try {
            const expiry = Date.now() + 30 * 24 * 60 * 60 * 1000;
            setSubscription(prev => ({
                ...prev,
                status: 'PAID',
                isActive: true,
                startDate: new Date(),
                expiryDate: new Date(expiry)
            }));

            const docRef = doc(db, role === 'seller' ? 'sellers' : 'users', userId);
            await updateDoc(docRef, {
                subscriptionStatus: "PAID",
                subscriptionStartDate: Date.now(),
                subscriptionExpiryDate: expiry
            });
            return true;
        } catch (error) {
            console.error("Error activating subscription in Firestore:", error);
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

    // Add product to Firestore
    const addProduct = async (product) => {
        if (!userId) return false;
        try {
            await addDoc(collection(db, "products"), {
                name: product.name,
                description: product.description,
                price: parseFloat(product.price) || 0,
                images: product.images || [],
                category: product.category || "Uncategorized",
                weight: parseFloat(product.weight) || 500,
                deliveryType: product.deliveryType || "PLATFORM",
                sellerPincode: product.sellerPincode || "500001",
                sellerId: userId,
                sellerName: userName,
                available: true,
                createdAt: Date.now()
            });
            return true;
        } catch (err) {
            console.error('Error adding product to Firestore:', err);
            throw err;
        }
    };

    // Update product in Firestore
    const updateProduct = async (productId, updatedProduct) => {
        try {
            const productRef = doc(db, "products", productId);
            await updateDoc(productRef, {
                name: updatedProduct.name,
                description: updatedProduct.description,
                price: parseFloat(updatedProduct.price) || 0,
                images: updatedProduct.images || [],
                category: updatedProduct.category || "Uncategorized",
                weight: parseFloat(updatedProduct.weight) || 500,
                deliveryType: updatedProduct.deliveryType || "PLATFORM",
                sellerPincode: updatedProduct.sellerPincode || "500001",
                available: updatedProduct.available !== undefined ? updatedProduct.available : true,
                updatedAt: Date.now()
            });
            return true;
        } catch (err) {
            console.error('Error updating product in Firestore:', err);
            throw err;
        }
    };

    // Delete product from Firestore
    const deleteProduct = async (productId) => {
        try {
            const productRef = doc(db, "products", productId);
            await deleteDoc(productRef);
            return true;
        } catch (err) {
            console.error('Error deleting product from Firestore:', err);
            throw err;
        }
    };

    // Update seller status in Firestore (Admin)
    const updateSellerStatus = async (sellerId, updates) => {
        try {
            const sellerRef = doc(db, "sellers", sellerId);
            await updateDoc(sellerRef, updates);
            return true;
        } catch (err) {
            console.error('Error updating seller status in Firestore:', err);
            throw err;
        }
    };

    // Place Order in Firestore
    const createOrder = async (orderData) => {
        try {
            const orderId = "ORD-" + Math.random().toString(36).substring(2, 9).toUpperCase();
            const shippingCharge = orderData.shippingCharge || 0;
            
            // Find product price
            const localProd = products.find(p => (p._id === orderData.productId || p.id === orderData.productId));
            const price = localProd ? localProd.price : 0;
            const totalAmount = price + shippingCharge;
            const payoutAmount = orderData.deliveryType === "PLATFORM" ? price : totalAmount;

            const newOrder = {
                orderId,
                sellerId: orderData.sellerId,
                customerId: userId,
                productId: orderData.productId,
                deliveryType: orderData.deliveryType,
                paymentMethod: orderData.paymentMethod,
                paymentStatus: orderData.paymentMethod === "PREPAID" ? "PAID" : "PENDING",
                orderStatus: "PLACED",
                shippingCharge,
                totalAmount,
                sellerPayoutStatus: "HOLD",
                payoutAmount,
                customerLocation: orderData.customerLocation,
                createdAt: Date.now()
            };

            await addDoc(collection(db, "orders"), newOrder);
            return true;
        } catch (error) {
            console.error("Error creating order:", error);
            throw error;
        }
    };

    // Update order status in Firestore
    const updateOrderStatus = async ({ orderId, newStatus }) => {
        try {
            const orderRef = doc(db, "orders", orderId);
            await updateDoc(orderRef, { orderStatus: newStatus });
            return true;
        } catch (error) {
            console.error("Error updating order status in Firestore:", error);
            throw error;
        }
    };

    // Calculate shipping rates (pure JS simulation matching Delhivery logic)
    const calculateShipping = async ({ sellerPincode, customerPincode, weight, paymentMethod }) => {
        let baseRate = 50;
        if (weight > 500) {
            const extraWeight = weight - 500;
            baseRate += Math.ceil(extraWeight / 1000) * 50;
        }
        const codFee = paymentMethod === "COD" ? 50 : 0;
        let distanceCharge = 0;
        if (sellerPincode && customerPincode && sellerPincode.charAt(0) !== customerPincode.charAt(0)) {
            distanceCharge = 40;
        }
        return {
            baseRate,
            codFee,
            distanceCharge,
            totalShipping: baseRate + codFee + distanceCharge
        };
    };

    // Logout
    const logout = async () => {
        try {
            await signOut(auth);
        } catch (err) {
            console.error("Sign out error:", err);
        }
        localStorage.removeItem("galliqueen_userId");
        setUserId(null);
        setIsLoggedIn(false);
        setRole(null);
        setOriginalRole(null);
        setPhone('');
        setEmail('');
        setKycStatus('unverified');
        setAccountStatus('active');
        setLocationGranted(false);
        setKycVerified(false);
    };

    // Switch Role locally
    const switchRole = () => {
        setRole(prev => prev === 'seller' ? 'buyer' : 'seller');
    };

    // Chat support helper
    const sendMessage = async (content) => {
        if (!userId) return;
        try {
            // 1. Save user's message
            await addDoc(collection(db, "messages"), {
                userId,
                role: "user",
                content,
                timestamp: Date.now()
            });

            // 2. Generate support bot response simulation client-side
            setTimeout(async () => {
                const greetings = [
                    "Hi there! I am the GalliQueen Support Assistant. I'm here to support women entrepreneurs. 👑",
                    "Hello! How can I help you grow your shop today? 🌸",
                    "Greetings from GalliQueen! Let me know if you need help listing products or setting up delivery. ✨"
                ];
                let reply = greetings[Math.floor(Math.random() * greetings.length)];
                if (content.toLowerCase().includes("product") || content.toLowerCase().includes("item")) {
                    reply = "To add a new product, go to your Seller Dashboard and click 'Add Product'. You can even use our AI text helper! 🛍️";
                } else if (content.toLowerCase().includes("status") || content.toLowerCase().includes("review")) {
                    reply = "Our team is currently reviewing your account. You will receive an update shortly! ⏳";
                } else if (content.toLowerCase().includes("verify") || content.toLowerCase().includes("otp")) {
                    reply = "Make sure to enter the verification code 123456 to verify your mobile number during signup. 📱";
                }

                await addDoc(collection(db, "messages"), {
                    userId,
                    role: "assistant",
                    content: reply,
                    timestamp: Date.now()
                });
            }, 1000);
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    // Phone Authentication OTP wrapper
    const sendPhoneOtp = async (phoneNumber, recaptchaContainerId) => {
        try {
            // Invisible RecaptchaVerifier
            const appVerifier = new RecaptchaVerifier(auth, recaptchaContainerId, {
                size: 'invisible',
                callback: () => {
                    // solved
                }
            });
            const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
            window.confirmationResult = confirmationResult;
            return confirmationResult;
        } catch (error) {
            console.warn("Firebase Phone Auth error, falling back to simulated OTP flow:", error);
            return { mock: true };
        }
    };

    const verifyPhoneOtp = async (otpCode) => {
        if (otpCode === '123456') {
            console.log("Mock OTP verified successfully!");
            // Update kycStatus inside sellers collection
            if (userId) {
                try {
                    const docRef = doc(db, "sellers", userId);
                    await updateDoc(docRef, { kycStatus: "verified", kycVerified: true });
                    setKycStatus("verified");
                    setKycVerified(true);
                } catch (err) {
                    console.error("Failed to update verification status:", err);
                }
            }
            return true;
        }
        if (window.confirmationResult) {
            try {
                const result = await window.confirmationResult.confirm(otpCode);
                if (userId) {
                    const docRef = doc(db, "sellers", userId);
                    await updateDoc(docRef, { kycStatus: "verified", kycVerified: true });
                    setKycStatus("verified");
                    setKycVerified(true);
                }
                return !!result.user;
            } catch (err) {
                console.error("Firebase OTP confirmation error:", err);
                throw err;
            }
        }
        throw new Error("Invalid verification code. Please enter 123456.");
    };

    // Backwards-compatible computed values
    const currentUser = {
        uid: userId || 'mock-user',
        name: userName,
        phone: phone,
        email: email,
        role: role,
        kycVerified: kycVerified,
        kycStatus: kycStatus,
        accountStatus: accountStatus,
    };

    const location = userLocation;

    const getTrialDaysRemaining = () => {
        const now = new Date();
        const end = subscription.trialEndDate || new Date();
        const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
        return Math.max(0, diff);
    };

    const isTrialActive = () => {
        return subscription.isTrial;
    };

    const canAddProduct = () => {
        return subscription.isActive;
    };

    const value = {
        // Auth
        isLoggedIn, role, originalRole, phone, email, userName, kycVerified, kycStatus, accountStatus,
        authLoading, currentUser, hasSession: !!userId,
        login, register, registerSeller, loginSeller, completeSellerLogin, selectRole, setRole, logout, verifyAadhar, switchRole,
        sendPhoneOtp, verifyPhoneOtp,
        // Location
        locationGranted, userLocation, location, grantLocation,
        // Subscription
        subscription, getTrialDaysRemaining, isTrialActive, canAddProduct,
        activateSubscription,
        // Data
        sellers, products, orders, messages,
        addProduct, updateProduct, deleteProduct, updateSellerStatus, createOrder, updateOrderStatus, calculateShipping, sendMessage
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
