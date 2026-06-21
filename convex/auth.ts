import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const registerWithEmail = mutation({
    args: {
        email: v.string(),
        password: v.string(),
    },
    handler: async (ctx, args) => {
        const emailLower = args.email.trim().toLowerCase();
        
        // Find existing user by email
        const existingUser = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", emailLower))
            .first();

        if (existingUser) {
            throw new Error("An account with this email address already exists. Please login instead.");
        }

        // Insert new user profile
        const userId = await ctx.db.insert("users", {
            email: emailLower,
            password: args.password,
            name: emailLower.split('@')[0], // Default name from email prefix
            kycVerified: false,
            subscriptionStatus: "FREE",
            subscriptionStartDate: Date.now(),
            subscriptionExpiryDate: Date.now(),
        });

        return userId;
    },
});

export const loginWithEmail = mutation({
    args: {
        email: v.string(),
        password: v.string(),
    },
    handler: async (ctx, args) => {
        const emailLower = args.email.trim().toLowerCase();

        // Find user by email
        const user = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", emailLower))
            .first();

        if (!user) {
            throw new Error("No account found with this email. Please sign up.");
        }

        if (user.password !== args.password) {
            throw new Error("Incorrect password. Please try again.");
        }

        return user._id; // Return the user ID as the session identifier
    },
});

export const registerSeller = mutation({
    args: {
        fullName: v.string(),
        shopName: v.string(),
        email: v.string(),
        mobileNumber: v.string(),
        password: v.string(),
    },
    handler: async (ctx, args) => {
        const emailLower = args.email.trim().toLowerCase();

        // Check if email already exists in sellers
        const existingSeller = await ctx.db
            .query("sellers")
            .withIndex("by_email", (q) => q.eq("email", emailLower))
            .first();

        if (existingSeller) {
            throw new Error("A seller account with this email already exists.");
        }

        // Insert into sellers table
        const sellerId = await ctx.db.insert("sellers", {
            fullName: args.fullName,
            shopName: args.shopName,
            email: emailLower,
            mobileNumber: args.mobileNumber,
            password: args.password,
            kycStatus: "pending",
            accountStatus: "under review",
            createdAt: Date.now(),
        });

        // Insert into users table for session compatibility
        const userId = await ctx.db.insert("users", {
            email: emailLower,
            password: args.password,
            phone: args.mobileNumber,
            role: "seller",
            name: args.fullName,
            kycVerified: false,
            kycStatus: "pending",
            subscriptionStatus: "FREE",
            subscriptionStartDate: Date.now(),
            subscriptionExpiryDate: Date.now() + 90 * 24 * 60 * 60 * 1000, // 90 days trial
        });

        // Add subscription record for the seller
        await ctx.db.insert("subscriptions", {
            userId: userId,
            price: 29,
            isActive: true,
            paymentStatus: "free_trial",
        });

        return userId;
    }
});

export const loginSeller = mutation({
    args: {
        email: v.string(),
        password: v.string(),
    },
    handler: async (ctx, args) => {
        const emailLower = args.email.trim().toLowerCase();
        
        // Find seller by email
        const seller = await ctx.db
            .query("sellers")
            .withIndex("by_email", (q) => q.eq("email", emailLower))
            .first();

        if (!seller) {
            throw new Error("No seller account found with this email. Please sign up.");
        }

        if (seller.password !== args.password) {
            throw new Error("Incorrect password. Please try again.");
        }

        // Find corresponding user record to get user ID for session
        const user = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", emailLower))
            .first();

        if (!user) {
            // If user record is somehow missing, create it now for compatibility
            const userId = await ctx.db.insert("users", {
                email: emailLower,
                password: seller.password,
                phone: seller.mobileNumber,
                role: "seller",
                name: seller.fullName,
                kycVerified: false,
                kycStatus: "pending",
                subscriptionStatus: "FREE",
                subscriptionStartDate: Date.now(),
                subscriptionExpiryDate: Date.now(),
            });
            return userId;
        }

        return user._id;
    }
});
