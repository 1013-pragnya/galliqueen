import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const sendOtp = mutation({
    args: { phone: v.string() },
    handler: async (ctx, args) => {
        // In a real app, you would integrate a service like Twilio or Resend here.
        // For this simulated environment, we just acknowledge the request.
        console.log(`Simulated sending OTP to ${args.phone}`);
        return { success: true, message: "OTP sent successfully" };
    },
});

export const verifyOtp = mutation({
    args: { phone: v.string(), otp: v.string() },
    handler: async (ctx, args) => {
        // Simulate OTP Verification - accept 123456 as the universal test code
        if (args.otp !== "123456") {
            throw new Error("Invalid OTP. Please enter 123456.");
        }

        // Find existing user by phone
        let user = await ctx.db
            .query("users")
            .withIndex("by_phone", (q) => q.eq("phone", args.phone))
            .first();

        // If user doesn't exist, create a basic placeholder shell
        // They will finish setup in RoleSelectScreen which calls updateRole
        if (!user) {
            const userId = await ctx.db.insert("users", {
                phone: args.phone,
                // role left undefined here -> AppContext will see `role === null` (or undefined) and show RoleSelectScreen
                name: "New User",
                kycVerified: false,
                subscriptionStatus: "FREE",
                subscriptionStartDate: Date.now(),
                subscriptionExpiryDate: Date.now(),
            });

            // Return the new ID
            return userId;
        }

        return user._id; // Return the Convex unqiue ID as the session token
    },
});
