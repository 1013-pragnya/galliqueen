import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        phone: v.string(),
        role: v.optional(v.union(v.literal("buyer"), v.literal("seller"), v.literal("admin"))),
        name: v.string(),
        kycVerified: v.boolean(),
        isPhoneVerified: v.optional(v.boolean()),

        // Subscription Data
        subscriptionStatus: v.union(v.literal("FREE"), v.literal("PAID"), v.literal("EXPIRED")),
        subscriptionStartDate: v.number(),
        subscriptionExpiryDate: v.number(),

        bankDetails: v.optional(
            v.object({
                accountName: v.string(),
                accountNumber: v.string(),
                ifsc: v.string(),
            })
        ),
    }).index("by_phone", ["phone"]),

    subscriptions: defineTable({
        userId: v.id("users"), // Reference to the users table
        price: v.number(),
        isActive: v.boolean(),
        paymentStatus: v.union(v.literal("free_trial"), v.literal("paid"), v.literal("cancelled")),
    }).index("by_userId", ["userId"]),

    products: defineTable({
        name: v.string(),
        description: v.string(),
        price: v.number(),
        images: v.array(v.string()),
        category: v.string(),
        weight: v.number(), // in grams
        deliveryType: v.union(v.literal("PLATFORM"), v.literal("SELF")),
        sellerId: v.id("users"), // Convex ID
        sellerName: v.string(),
        available: v.boolean(),
        createdAt: v.number(),
    }).index("by_sellerId", ["sellerId"]),

    orders: defineTable({
        orderId: v.string(),
        sellerId: v.id("users"),
        customerId: v.id("users"),
        productId: v.id("products"),
        deliveryType: v.union(v.literal("PLATFORM"), v.literal("SELF")),
        paymentMethod: v.union(v.literal("PREPAID"), v.literal("COD")),
        paymentStatus: v.union(v.literal("PENDING"), v.literal("PAID"), v.literal("COLLECTED")),
        orderStatus: v.union(
            v.literal("PLACED"),
            v.literal("CONFIRMED"),
            v.literal("SHIPPED"),
            v.literal("DELIVERED"),
            v.literal("COMPLETED"),
            v.literal("CANCELLED")
        ),
        shippingCharge: v.number(),
        totalAmount: v.number(),
        trackingId: v.optional(v.string()),
        sellerPayoutStatus: v.union(v.literal("HOLD"), v.literal("RELEASED")),
        payoutAmount: v.number(),
        customerLocation: v.object({
            address: v.string(),
            pincode: v.string(),
            city: v.string(),
            state: v.string(),
        }),
        createdAt: v.number(),
    })
        .index("by_sellerId", ["sellerId"])
        .index("by_customerId", ["customerId"])
        .index("by_orderStatus", ["orderStatus"]),
});
