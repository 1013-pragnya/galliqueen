import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get user profile by Convex ID
export const getUser = query({
    args: { id: v.id("users") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.id);
    },
});

export const verifyKyc = mutation({
    args: { id: v.id("users") },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.id, { kycVerified: true });
        return true;
    }
});

// Update user profile and role (after phone login)
export const updateRole = mutation({
    args: {
        id: v.id("users"),
        role: v.union(v.literal("buyer"), v.literal("seller"), v.literal("admin")),
        name: v.string(),
    },
    handler: async (ctx, args) => {
        const existingUser = await ctx.db.get(args.id);
        if (!existingUser) throw new Error("User not found");

        const now = Date.now();
        let subscriptionStatus: "FREE" | "PAID" | "EXPIRED" = "FREE";
        let subscriptionExpiryDate = now;

        // If seller, give 3 months free trial
        if (args.role === "seller") {
            const threeMonthsInMs = 90 * 24 * 60 * 60 * 1000;
            subscriptionExpiryDate = now + threeMonthsInMs;
        }

        await ctx.db.patch(args.id, {
            role: args.role,
            name: args.name,
            kycVerified: false,
            subscriptionStatus,
            subscriptionStartDate: now,
            subscriptionExpiryDate,
        });

        if (args.role === "seller") {
            await ctx.db.insert("subscriptions", {
                userId: args.id,
                price: 29,
                isActive: true,
                paymentStatus: "free_trial",
            });
        }

        return args.id;
    },
});

// Update the user's subscription after a successful payment
export const activateSubscription = mutation({
    args: { id: v.id("users") },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.id);

        if (!user) throw new Error("User not found");

        const currentExpiry = user.subscriptionExpiryDate || Date.now();
        const oneMonthInMs = 30 * 24 * 60 * 60 * 1000;
        const newExpiry = Math.max(currentExpiry, Date.now()) + oneMonthInMs;

        await ctx.db.patch(user._id, {
            subscriptionStatus: "PAID",
            subscriptionStartDate: Date.now(),
            subscriptionExpiryDate: newExpiry,
        });

        // We can also update the subscriptions table, finding it by userId
        const subscription = await ctx.db
            .query("subscriptions")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .first();

        if (subscription) {
            await ctx.db.patch(subscription._id, {
                isActive: true,
                paymentStatus: "paid"
            });
        }

        return true;
    },
});

// Check and expire subscription if necessary
export const checkSubscription = mutation({
    args: { id: v.id("users") },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.id);

        if (!user || user.role !== "seller") return true; // Buyers don't expire

        const now = Date.now();

        if (user.subscriptionExpiryDate < now && user.subscriptionStatus !== "EXPIRED") {
            await ctx.db.patch(user._id, {
                subscriptionStatus: "EXPIRED",
            });

            const subscription = await ctx.db
                .query("subscriptions")
                .withIndex("by_userId", (q) => q.eq("userId", user._id))
                .first();

            if (subscription) {
                await ctx.db.patch(subscription._id, {
                    isActive: false,
                });
            }
            return false; // Expired
        }

        return user.subscriptionStatus !== "EXPIRED";
    }
});
