import { action, mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini SDK with fallback to prevent crash during deploy
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "dummy_key_to_prevent_crash" });


// Fetch chat history for the current user
export const getMessages = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("messages")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .order("asc")
            .collect();
    },
});


// User sends a message -> triggers the AI action
export const sendMessage = mutation({
    args: {
        userId: v.id("users"),
        content: v.string(),
    },
    handler: async (ctx, args) => {
        // 1. Save user's message
        await ctx.db.insert("messages", {
            userId: args.userId,
            role: "user",
            content: args.content,
            timestamp: Date.now(),
        });

        // 2. Schedule the AI to respond in the background
        await ctx.scheduler.runAfter(0, api.chat.generateResponse, {
            userId: args.userId,
        });

        return true;
    },
});


// Background action to generate the AI response using Gemini
export const generateResponse = action({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        // Fetch recent context from the database
        const recentMessages = await ctx.runQuery(api.chat.getRecentContext, { userId: args.userId });

        // System instructions to guide the AI's persona
        const systemInstruction = `You are the GalliQueen Support Assistant. You help women entrepreneurs and customers on the GalliQueen app. 
        GalliQueen is a platform designed to empower local women by allowing them to sell handcrafted goods, food, and local products.
        Keep your answers extremely concise, friendly, and helpful. Use emojis occasionally.`;

        // Format history for Gemini API
        const history = recentMessages.map(msg => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }]
        }));

        const latestMessage = history.pop(); // Remove the last message to use as the prompt

        let responseText = "I'm sorry, I'm having trouble connecting to my brain right now! Please try again later.";

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: [
                    ...history,
                    latestMessage
                ],
                config: {
                    systemInstruction: systemInstruction,
                    temperature: 0.7,
                    maxOutputTokens: 250,
                }
            });

            if (response.text) {
                responseText = response.text;
            }
        } catch (error) {
            console.error("Gemini API Error:", error);
        }

        // Save the AI's response back to the database
        await ctx.runMutation(api.chat.saveResponse, {
            userId: args.userId,
            content: responseText,
        });
    },
});


// Internal query to fetch context for the AI
export const getRecentContext = query({
    args: { userId: v.id("users") },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("messages")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .order("desc")
            .take(10); // Grab last 10 messages for context, reversing to get oldest first
    }
});

// Internal mutation to save the AI's response
export const saveResponse = mutation({
    args: {
        userId: v.id("users"),
        content: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.insert("messages", {
            userId: args.userId,
            role: "assistant",
            content: args.content,
            timestamp: Date.now(),
        });
    }
});
