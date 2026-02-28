import { action } from "./_generated/server";
import { v } from "convex/values";

export const generateDescription = action({
    args: {
        name: v.string(),
        category: v.string(),
    },
    handler: async (ctx, args) => {
        // Simulate an AI network latency of 1500ms
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const { name, category } = args;

        // Smart templates based on category
        const templates = {
            stitching: `Experience the perfect blend of tradition and modern styling with our custom ${name}. We provide expert tailoring with premium finishing, ensuring a flawless fit that flatters your silhouette. Every piece is crafted with attention to detail and high-quality threads.`,
            food: `Taste the authentic flavors of home with our fresh, delicious ${name}. Made daily using traditional recipes, pure ingredients, and zero artificial colors or preservatives. Perfect for those who miss the comforting taste of mom's cooking!`,
            pickles: `Spice up your meals with our hand-crafted, sun-dried ${name}! Made using our grandmother's secret recipe, premium spices, and pure cold-pressed oil. It has the perfect balance of tanginess and spice to elevate any ordinary dish.`,
            sarees: `Drape yourself in elegance with this beautiful, handwoven ${name}. Featuring intricate traditional motifs and a rich texture, this lightweight saree is perfect for both casual wear and festive occasions. The fabric is breathable, easy to maintain, and comes with a running blouse piece.`,
            mehendi: `Looking for flawless bridal or festive designs? Our organic henna creates a rich, dark stain that lasts for weeks. We specialize in intricate, personalized ${name} designs that will make you stand out on your special occasion.`,
            baking: `Indulge your sweet tooth with our incredibly moist and fluffy ${name}. Baked fresh upon order using premium ingredients, rich chocolate, and creamy frosting. Perfect for birthdays, anniversaries, or just to satisfy your midnight cravings!`,
            handicrafts: `Add a touch of vibrant Indian heritage to your collection with this beautifully crafted ${name}. Each piece is painstakingly handcrafted by skilled local artisans, ensuring that no two items are exactly alike. Durable, colorful, and perfect for gifting.`,
            jewelry: `Shine bright with this exquisitely designed ${name}. Made with high-quality materials and a premium finish that won't tarnish easily. Whether you're dressing up for a wedding or a party, this statement piece adds the perfect touch of glamour to your outfit.`,
            beauty: `Pamper yourself and glow with our professional ${name} service. We use only premium, skin-friendly products to give you a refreshing, flawless look. Perfect for brides, bridesmaids, or simply a deeply relaxing weekend treat.`,
        };

        const defaultDescription = `Discover the outstanding quality of our ${name}. Made with love and the finest materials, this product promises excellent value and durability. Order today and experience the GalliQueen difference for yourself!`;

        let generatedText = templates[category as keyof typeof templates] || defaultDescription;

        // Add some dynamic bullet points at the end
        generatedText += `\n\n✨ Why Choose This?\n✅ Premium Quality\n✅ 100% Authentic\n✅ Loved by our customers`;

        return generatedText;
    },
});
