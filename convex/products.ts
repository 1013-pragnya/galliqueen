import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getProducts = query({
    args: {},
    handler: async (ctx) => {
        const products = await ctx.db.query("products").filter(q => q.eq(q.field("available"), true)).order("desc").collect();
        return Promise.all(
            products.map(async (product) => ({
                ...product,
                images: await Promise.all(product.images.map((id) => ctx.storage.getUrl(id))),
            }))
        );
    },
});

export const getSellerProducts = query({
    args: { sellerId: v.id("users") },
    handler: async (ctx, args) => {
        const products = await ctx.db.query("products")
            .withIndex("by_sellerId", q => q.eq("sellerId", args.sellerId))
            .order("desc")
            .collect();
        return Promise.all(
            products.map(async (product) => ({
                ...product,
                images: await Promise.all(product.images.map((id) => ctx.storage.getUrl(id))),
            }))
        );
    },
});

export const addProduct = mutation({
    args: {
        name: v.string(),
        description: v.string(),
        price: v.number(),
        images: v.array(v.string()),
        category: v.string(),
        weight: v.number(),
        deliveryType: v.union(v.literal("PLATFORM"), v.literal("SELF")),
        sellerPincode: v.string(),
        sellerId: v.id("users"),
        sellerName: v.string(),
    },
    handler: async (ctx, args) => {
        // Check if seller has active subscription
        const user = await ctx.db.get(args.sellerId);
        if (!user) throw new Error("User not found");
        if (user.subscriptionStatus !== "PAID" && user.subscriptionStatus !== "FREE") {
            throw new Error("Active subscription required to add products");
        }

        const productId = await ctx.db.insert("products", {
            ...args,
            available: true,
            createdAt: Date.now(),
        });
        return productId;
    },
});
