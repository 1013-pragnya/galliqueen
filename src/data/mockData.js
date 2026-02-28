export const CATEGORIES = [
    { id: 'stitching', name: 'Stitching', icon: '🧵', color: '#8B5CF6' },
    { id: 'sarees', name: 'Sarees', icon: '👗', color: '#BE185D' },
    { id: 'pickles', name: 'Pickles', icon: '🫙', color: '#D97706' },
    { id: 'food', name: 'Home Food', icon: '🍱', color: '#059669' },
    { id: 'mehendi', name: 'Mehendi', icon: '🌿', color: '#10B981' },
    { id: 'handicrafts', name: 'Handicrafts', icon: '🎨', color: '#6366F1' },
    { id: 'baking', name: 'Baking', icon: '🧁', color: '#EC4899' },
    { id: 'flour', name: 'Flour Mill', icon: '🌾', color: '#B8860B' },
    { id: 'beauty', name: 'Beauty & Salon', icon: '💇‍♀️', color: '#DB2777' },
    { id: 'jewelry', name: 'Jewelry', icon: '💍', color: '#F59E0B' },
    { id: 'papad', name: 'Papad & Fryums', icon: '🍘', color: '#EA580C' },
    { id: 'plants', name: 'Plants & Nursery', icon: '🪴', color: '#16A34A' },
    { id: 'vegetables', name: 'Vegetables', icon: '🥦', color: '#22C55E' },
    { id: 'kirana', name: 'Kirana Store', icon: '🏪', color: '#D97706' },
    { id: 'catering', name: 'Catering', icon: '🥘', color: '#EF4444' },
];

export const SELLERS = [
    {
        id: 's1',
        userId: 'u1',
        businessName: 'Lakshmi Stitching Center',
        ownerName: 'Lakshmi Devi',
        category: 'stitching',
        location: { lat: 17.385, lng: 78.487, area: 'Sultan Bazaar' },
        description: 'Expert blouse and dress stitching for 15 years. Perfect fitting guaranteed.',
        phone: '+91 98765 43210',
        verified: true,
        rating: 4.8,
        reviewCount: 124,
        image: null,
        distance: '0.3 km',
    },
    {
        id: 's2',
        userId: 'u2',
        businessName: 'Amma\'s Kitchen',
        ownerName: 'Padma Rao',
        category: 'food',
        location: { lat: 17.387, lng: 78.489, area: 'Koti' },
        description: 'Authentic home-cooked meals, tiffin service, and special sweets for festivals.',
        phone: '+91 91234 56789',
        verified: true,
        rating: 4.9,
        reviewCount: 89,
        image: null,
        distance: '0.5 km',
    },
    {
        id: 's3',
        userId: 'u3',
        businessName: 'Radha\'s Pickle House',
        ownerName: 'Radha Kumari',
        category: 'pickles',
        location: { lat: 17.390, lng: 78.491, area: 'Nallakunta' },
        description: 'Traditional Andhra pickles — mango, lemon, gongura. No preservatives!',
        phone: '+91 87654 32190',
        verified: true,
        rating: 4.7,
        reviewCount: 56,
        image: null,
        distance: '0.8 km',
    },
    {
        id: 's4',
        userId: 'u4',
        businessName: 'Zara Mehendi Art',
        ownerName: 'Zara Begum',
        category: 'mehendi',
        location: { lat: 17.382, lng: 78.485, area: 'Charminar' },
        description: 'Beautiful Arabic & Indian mehendi designs for weddings and festivals.',
        phone: '+91 76543 21098',
        verified: true,
        rating: 4.9,
        reviewCount: 203,
        image: null,
        distance: '1.2 km',
    },
    {
        id: 's5',
        userId: 'u5',
        businessName: 'Sunitha Saree Collection',
        ownerName: 'Sunitha Reddy',
        category: 'sarees',
        location: { lat: 17.388, lng: 78.490, area: 'Abids' },
        description: 'Handloom cotton & silk sarees at wholesale prices. Pochampally & Mangalgiri.',
        phone: '+91 65432 10987',
        verified: true,
        rating: 4.6,
        reviewCount: 78,
        image: null,
        distance: '0.6 km',
    },
    {
        id: 's6',
        userId: 'u6',
        businessName: 'Sweet Crumbs Bakery',
        ownerName: 'Divya Sharma',
        category: 'baking',
        location: { lat: 17.391, lng: 78.493, area: 'Himayatnagar' },
        description: 'Custom cakes, cookies, and pastries baked fresh at home. Eggless options available.',
        phone: '+91 54321 09876',
        verified: true,
        rating: 4.8,
        reviewCount: 145,
        image: null,
        distance: '1.0 km',
    },
    {
        id: 's7',
        userId: 'u7',
        businessName: 'Kavya Handicrafts',
        ownerName: 'Kavya Nair',
        category: 'handicrafts',
        location: { lat: 17.383, lng: 78.484, area: 'Laad Bazaar' },
        description: 'Handmade bangles, embroidery, mirror work. Traditional Hyderabadi craft.',
        phone: '+91 43210 98765',
        verified: false,
        rating: 4.5,
        reviewCount: 33,
        image: null,
        distance: '1.5 km',
    },
    {
        id: 's8',
        userId: 'u8',
        businessName: 'Nirmala Flour Mill',
        ownerName: 'Nirmala Bai',
        category: 'flour',
        location: { lat: 17.386, lng: 78.488, area: 'Malakpet' },
        description: 'Fresh ground atta, rice flour, idli rava. Clean hygienic mill.',
        phone: '+91 32109 87654',
        verified: true,
        rating: 4.4,
        reviewCount: 67,
        image: null,
        distance: '0.4 km',
    },
];

export const TESTIMONIALS = [
    {
        id: 't2',
        type: 'customer',
        name: 'Anjali Desai',
        business: '',
        title: 'Finding the best local tailors easily',
        thumbnail: 'https://picsum.photos/seed/testimonial2/400/250',
        videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        duration: '1:45',
    },
    {
        id: 't3',
        type: 'seller',
        name: 'Lakshmi Devi',
        business: 'Lakshmi Stitching Center',
        title: 'Earning a steady income from home',
        thumbnail: 'https://picsum.photos/seed/testimonial3/400/250',
        videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        duration: '3:10',
    },
];

export const PRODUCTS = [
    // Stitching
    { id: 'p1', sellerId: 's1', name: 'Blouse Stitching', description: 'Custom blouse with perfect fitting', price: 350, available: true, category: 'stitching' },
    { id: 'p2', sellerId: 's1', name: 'Churidar Set', description: 'Full set stitching - top, bottom & dupatta', price: 800, available: true, category: 'stitching' },
    { id: 'p3', sellerId: 's1', name: 'Kids Dress', description: 'Custom kids dress any design', price: 500, available: true, category: 'stitching' },

    // Food
    { id: 'p4', sellerId: 's2', name: 'Veg Thali', description: 'Rice, dal, sabzi, roti, pickle', price: 80, available: true, category: 'food' },
    { id: 'p5', sellerId: 's2', name: 'Biryani (Veg)', description: 'Homestyle Hyderabadi biryani', price: 120, available: true, category: 'food' },
    { id: 'p6', sellerId: 's2', name: 'Monthly Tiffin', description: '30 days lunch & dinner', price: 3500, available: true, category: 'food' },

    // Pickles
    { id: 'p7', sellerId: 's3', name: 'Mango Pickle (500g)', description: 'Andhra style avakaya', price: 180, available: true, category: 'pickles' },
    { id: 'p8', sellerId: 's3', name: 'Gongura Pickle', description: 'Tangy red sorrel leaves pickle', price: 150, available: true, category: 'pickles' },

    // Mehendi
    { id: 'p9', sellerId: 's4', name: 'Bridal Mehendi', description: 'Full hands & feet - Arabic design', price: 2500, available: true, category: 'mehendi' },
    { id: 'p10', sellerId: 's4', name: 'Party Mehendi', description: 'Simple front hand design', price: 300, available: true, category: 'mehendi' },

    // Sarees
    { id: 'p11', sellerId: 's5', name: 'Pochampally Silk', description: 'Pure silk Ikat weave', price: 2800, available: true, category: 'sarees' },
    { id: 'p12', sellerId: 's5', name: 'Cotton Saree', description: 'Daily wear handloom cotton', price: 650, available: true, category: 'sarees' },

    // Baking
    { id: 'p13', sellerId: 's6', name: 'Custom Cake (1kg)', description: 'Any design, any flavor', price: 900, available: true, category: 'baking' },
    { id: 'p14', sellerId: 's6', name: 'Cookie Box (12pcs)', description: 'Assorted cookies gift box', price: 350, available: true, category: 'baking' },
    { id: 'p15', sellerId: 's6', name: 'Cupcakes (6pcs)', description: 'Vanilla / Chocolate with frosting', price: 300, available: true, category: 'baking' },

    // Handicrafts
    { id: 'p16', sellerId: 's7', name: 'Lac Bangles Set', description: 'Set of 4 colorful lac bangles', price: 200, available: true, category: 'handicrafts' },
    { id: 'p17', sellerId: 's7', name: 'Embroidered Clutch', description: 'Handmade mirror work clutch', price: 450, available: true, category: 'handicrafts' },

    // Flour Mill
    { id: 'p18', sellerId: 's8', name: 'Wheat Atta (5kg)', description: 'Fresh ground whole wheat', price: 220, available: true, category: 'flour' },
    { id: 'p19', sellerId: 's8', name: 'Rice Flour (1kg)', description: 'Fine rice flour for dosa/idli', price: 60, available: true, category: 'flour' },
    { id: 'p20', sellerId: 's8', name: 'Idli Rava (2kg)', description: 'Perfect consistency for soft idlis', price: 120, available: true, category: 'flour' },
];

export const REVIEWS = [
    { sellerId: 's1', customerId: 'c1', customerName: 'Priya', rating: 5, comment: 'Best blouse stitching! Perfect fitting every time.' },
    { sellerId: 's2', customerId: 'c2', customerName: 'Meena', rating: 5, comment: 'Home food tastes like my mother\'s cooking. Love it!' },
    { sellerId: 's3', customerId: 'c3', customerName: 'Swathi', rating: 4, comment: 'Very tasty mango pickle. Will order again.' },
    { sellerId: 's4', customerId: 'c4', customerName: 'Fatima', rating: 5, comment: 'Beautiful bridal mehendi! Everyone loved it.' },
    { sellerId: 's5', customerId: 'c5', customerName: 'Rekha', rating: 5, comment: 'Original handloom at great prices.' },
    { sellerId: 's6', customerId: 'c6', customerName: 'Anjali', rating: 5, comment: 'Amazing cake for my daughter\'s birthday!' },
    { sellerId: 's4', customerId: 'c7', customerName: 'Ayesha', rating: 5, comment: 'Zara di is very talented. Best mehendi artist!' },
    { sellerId: 's2', customerId: 'c8', customerName: 'Lalitha', rating: 4, comment: 'Monthly tiffin service is very convenient.' },
];

export const SAMPLE_ORDERS = [
    { id: 'ord_1', sellerId: 's1', sellerName: 'Lakshmi Stitching Center', customerId: 'c1', customerName: 'Priya', items: [{ name: 'Blouse Stitching', qty: 2, price: 350 }], total: 700, status: 'completed', createdAt: '2026-02-25T10:00:00Z' },
    { id: 'ord_2', sellerId: 's2', sellerName: 'Amma\'s Kitchen', customerId: 'c2', customerName: 'Meena', items: [{ name: 'Veg Thali', qty: 1, price: 80 }], total: 80, status: 'delivered', createdAt: '2026-02-26T08:00:00Z' },
    { id: 'ord_3', sellerId: 's6', sellerName: 'Sweet Crumbs Bakery', customerId: 'c6', customerName: 'Anjali', items: [{ name: 'Custom Cake (1kg)', qty: 1, price: 900 }], total: 900, status: 'processing', createdAt: '2026-02-26T09:30:00Z' },
];

export function getSellerProducts(sellerId) {
    return PRODUCTS.filter(p => p.sellerId === sellerId);
}

export function getSellerReviews(sellerId) {
    return REVIEWS.filter(r => r.sellerId === sellerId);
}

export function getCategoryName(categoryId, t) {
    const defaultName = CATEGORIES.find(c => c.id === categoryId)?.name || categoryId;
    if (t && categoryId) {
        const translKey = `cat${categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}`;
        return t(translKey) || defaultName;
    }
    return defaultName;
}

export function getCategoryIcon(categoryId) {
    return CATEGORIES.find(c => c.id === categoryId)?.icon || '📦';
}
