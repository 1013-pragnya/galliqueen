import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";

// Mock Delhivery rate calculation action (since we don't have real API keys right now)
// In a real scenario, this would be an `action` that uses `fetch` to call Delhivery.
export const calculateShipping = action({
    args: {
        sellerPincode: v.string(),
        customerPincode: v.string(),
        weight: v.number(), // in grams
        paymentMethod: v.union(v.literal("PREPAID"), v.literal("COD")),
    },
    handler: async (ctx, args) => {
        // Mock shipping cost logic
        // Base rate: ₹50 for 500g
        let baseRate = 50;

        // Add ₹50 per extra kg
        if (args.weight > 500) {
            const extraWeight = args.weight - 500;
            baseRate += Math.ceil(extraWeight / 1000) * 50;
        }

        // COD fee usually ₹50 flat
        const codFee = args.paymentMethod === "COD" ? 50 : 0;

        // Additional charge if pincodes are far (mock logic)
        // If first digits don't match, assume different state -> add ₹40
        let distanceCharge = 0;
        if (args.sellerPincode.charAt(0) !== args.customerPincode.charAt(0)) {
            distanceCharge = 40;
        }

        const totalShipping = baseRate + codFee + distanceCharge;

        return {
            baseRate,
            codFee,
            distanceCharge,
            totalShipping
        };
    }
});

export const createOrder = mutation({
    args: {
        sellerId: v.id("users"),
        customerId: v.id("users"),
        productId: v.id("products"),
        deliveryType: v.union(v.literal("PLATFORM"), v.literal("SELF")),
        paymentMethod: v.union(v.literal("PREPAID"), v.literal("COD")),
        shippingCharge: v.number(),
        customerLocation: v.object({
            address: v.string(),
            pincode: v.string(),
            city: v.string(),
            state: v.string(),
        })
    },
    handler: async (ctx, args) => {
        const customer = await ctx.db.get(args.customerId);
        if (!customer) throw new Error("Customer not found");

        // For COD, enforce phone verification
        // if (args.paymentMethod === "COD" && !customer.isPhoneVerified) {
        //    throw new Error("Phone verification required for COD orders.");
        // }

        const product = await ctx.db.get(args.productId);
        if (!product) throw new Error("Product not found");

        const orderId = "ORD-" + Math.random().toString(36).substring(2, 9).toUpperCase();

        // Calculate totals
        const totalAmount = product.price + args.shippingCharge;

        // Calculate payout
        // For Platform delivery, the shipping charge was just collected to pay Delhivery. Seller gets product.price.
        // For Self delivery, seller gets product.price + shippingCharge (since they handle it).
        // The gateway fee could be deducted here, e.g., 2%. We'll do 0 for now as per instructions (no margin).
        const payoutAmount = args.deliveryType === "PLATFORM" ? product.price : totalAmount;

        const newOrderId = await ctx.db.insert("orders", {
            orderId,
            sellerId: args.sellerId,
            customerId: args.customerId,
            productId: args.productId,
            deliveryType: args.deliveryType,
            paymentMethod: args.paymentMethod,
            paymentStatus: args.paymentMethod === "PREPAID" ? "PAID" : "PENDING",
            orderStatus: "PLACED",
            shippingCharge: args.shippingCharge,
            totalAmount,
            sellerPayoutStatus: "HOLD",
            payoutAmount,
            customerLocation: args.customerLocation,
            createdAt: Date.now(),
        });

        return newOrderId;
    }
});

export const getSellerOrders = query({
    args: { sellerId: v.id("users") },
    handler: async (ctx, args) => {
        return await ctx.db.query("orders")
            .withIndex("by_sellerId", q => q.eq("sellerId", args.sellerId))
            .order("desc")
            .collect();
    }
});

export const getCustomerOrders = query({
    args: { customerId: v.id("users") },
    handler: async (ctx, args) => {
        return await ctx.db.query("orders")
            .withIndex("by_customerId", q => q.eq("customerId", args.customerId))
            .order("desc")
            .collect();
    }
});

export const updateOrderStatus = mutation({
    args: {
        orderId: v.id("orders"),
        status: v.union(
            v.literal("PLACED"),
            v.literal("CONFIRMED"),
            v.literal("SHIPPED"),
            v.literal("DELIVERED"),
            v.literal("COMPLETED"),
            v.literal("CANCELLED")
        ),
        trackingId: v.optional(v.string())
    },
    handler: async (ctx, args) => {
        const order = await ctx.db.get(args.orderId);
        if (!order) throw new Error("Order not found");

        const updateData: any = { orderStatus: args.status };
        if (args.trackingId) {
            updateData.trackingId = args.trackingId;
        }

        // If delivered, logic for payout could be simulated here
        // (e.g. payout status remains HOLD, a cron job checks it)
        if (args.status === "DELIVERED" && order.paymentMethod === "COD") {
            updateData.paymentStatus = "COLLECTED";
        }

        await ctx.db.patch(args.orderId, updateData);
        return true;
    }
});
