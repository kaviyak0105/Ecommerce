// ==========================================
// KARVI GIFTS - PRODUCT DATABASE
// ==========================================

const productsData = [
    // ========== MUGS (5 shapes) ==========
    {
        id: 1,
        name: "Classic Round Mug",
        category: "mug",
        price: 299,
        rating: 4.5,
        reviews: 23,
        images: "images/roundmug.png",
        emoji: "☕",
        shape: "Round",
        description: "Classic ceramic round mug perfect for daily use"
    },
    {
        id: 2,
        name: "Square Mug",
        category: "mug",
        price: 349,
        rating: 4.7,
        reviews: 18,
        images: "images/squaremug.png",
        emoji: "☕",
        shape: "Square",
        description: "Modern square-shaped mug with unique design"
    },
    {
        id: 3,
        name: "Tall Latte Mug",
        category: "mug",
        price: 329,
        rating: 4.6,
        reviews: 31,
        images: "images/tallmug.png",
        emoji: "☕",
        shape: "Tall",
        description: "Perfect for lattes and tall beverages"
    },
    {
        id: 4,
        name: "Travel Mug",
        category: "mug",
        price: 399,
        rating: 4.8,
        reviews: 45,
        images: "images/travel.png",
        emoji: "☕",
        shape: "Travel",
        description: "Insulated travel mug for on-the-go"
    },
    {
        id: 5,
        name: "Heart-Shaped Mug",
        category: "mug",
        price: 359,
        rating: 4.9,
        reviews: 52,
        images: "images/heartmug.png",
        emoji: "☕",
        shape: "Heart",
        description: "Adorable heart-shaped ceramic mug"
    },

    // ========== KEYCHAINS (Multiple shapes) ==========
    {
        id: 42,
        name: "Round Keychain",
        category: "keychain",
        price: 149,
        rating: 4.5,
        reviews: 40,
        images: "images/roundkeychain.png",
        emoji: "🔑",
        shape: "Round",
        description: "Cute round personalized keychain"
    },
    {
        id: 43,
        name: "Square Keychain",
        category: "keychain",
        price: 149,
        rating: 4.6,
        reviews: 38,
        images: "images/squarekeychain.png",
        emoji: "🔑",
        shape: "Square",
        description: "Modern square-shaped keychain"
    },
    {
        id: 44,
        name: "Heart Keychain",
        category: "keychain",
        price: 159,
        rating: 4.8,
        reviews: 55,
        images: "images/heartkey.png",
        emoji: "🔑",
        shape: "Heart",
        description: "Adorable heart-shaped keychain"
    },
    {
        id: 45,
        name: "Star Keychain",
        category: "keychain",
        price: 159,
        rating: 4.7,
        reviews: 42,
        images: "images/starkey.png",
        emoji: "🔑",
        shape: "Star",
        description: "Shiny star-shaped keychain"
    },
    {
        id: 47,
        name: "Hexagon Keychain",
        category: "keychain",
        price: 169,
        rating: 4.9,
        reviews: 62,
        images: "images/hexakeychain.png",
        emoji: "🔑",
        shape: "Hexagon",
        description: "Trendy hexagon-shaped keychain"
    },

    // ========== PILLOWS (5 shapes) ==========
    {
        id: 48,
        name: "Square Pillow",
        category: "pillow",
        price: 599,
        rating: 4.7,
        reviews: 65,
        images: "images/squarepillows.png",
        emoji: "🛏️",
        shape: "Square",
        description: "Comfortable square personalized pillow"
    },
    {
        id: 49,
        name: "Rectangular Pillow",
        category: "pillow",
        price: 649,
        rating: 4.8,
        reviews: 78,
        images: "images/rectangularpillow.png",
        emoji: "🛏️",
        shape: "Rectangular",
        description: "Classic rectangular body pillow"
    },
    {
        id: 50,
        name: "Round Circular Pillow",
        category: "pillow",
        price: 599,
        rating: 4.6,
        reviews: 52,
        images: "images/roundpillow.png",
        emoji: "🛏️",
        shape: "Round",
        description: "Soft round decorative pillow"
    },
    {
        id: 51,
        name: "Heart-Shaped Pillow",
        category: "pillow",
        price: 649,
        rating: 4.9,
        reviews: 89,
        images: "images/heartpillow.png",
        emoji: "🛏️",
        shape: "Heart",
        description: "Romantic heart-shaped cushion pillow"
    },
    {
        id: 52,
        name: "Oval Pillow",
        category: "pillow",
        price: 599,
        rating: 4.5,
        reviews: 41,
        images: "images/ovalpillow.png",
        emoji: "🛏️",
        shape: "Oval",
        description: "Elegant oval-shaped pillow cover"
    },

    // ========== MOBILE COVERS ==========
    // Oppo Covers
    {
        id: 53,
        name: "Oppo A13 Cover",
        category: "mobile",
        price: 249,
        rating: 4.6,
        reviews: 33,
        images: "images/oppo13.png",
        emoji: "📱",
        brand: "Oppo",
        model: "A13",
        description: "Premium Oppo A13 personalized phone cover"
    },
    {
        id: 55,
        name: "Oppo A53 Cover",
        category: "mobile",
        price: 279,
        rating: 4.7,
        reviews: 44,
        images: "images/oppo54.png",
        emoji: "📱",
        brand: "Oppo",
        model: "A53",
        description: "Stylish Oppo A53 personalized case"
    },

    // Vivo Covers
    {
        id: 56,
        name: "Vivo Y30 Cover",
        category: "mobile",
        price: 249,
        rating: 4.5,
        reviews: 30,
        images: "images/vivo y30.png",
        emoji: "📱",
        brand: "Vivo",
        model: "Y30",
        description: "Premium Vivo Y30 protective cover"
    },
    {
        id: 57,
        name: "Vivo Y50 Cover",
        category: "mobile",
        price: 279,
        rating: 4.7,
        reviews: 48,
        images: "images/vivo y50.png",
        emoji: "📱",
        brand: "Vivo",
        model: "Y50",
        description: "Trendy Vivo Y50 personalized case"
    },

    // Redmi Covers
    {
        id: 60,
        name: "Redmi Note 10 Cover",
        category: "mobile",
        price: 279,
        rating: 4.7,
        reviews: 51,
        images: "images/redminote10.png",
        emoji: "📱",
        brand: "Redmi",
        model: "Note 10",
        description: "Premium Redmi Note 10 personalized case"
    },
    {
        id: 61,
        name: "Redmi 9 Cover",
        category: "mobile",
        price: 249,
        rating: 4.5,
        reviews: 32,
        images: "images/redmi9.png",
        emoji: "📱",
        brand: "Redmi",
        model: "9",
        description: "Stylish Redmi 9 custom cover"
    },

    // OnePlus Covers
    {
        id: 66,
        name: "OnePlus 9 Cover",
        category: "mobile",
        price: 349,
        rating: 4.8,
        reviews: 58,
        images: "images/oneplus9.png",
        emoji: "📱",
        brand: "OnePlus",
        model: "9",
        description: "Stylish OnePlus 9 protective case"
    },
    {
        id: 67,
        name: "OnePlus 10 Cover",
        category: "mobile",
        price: 379,
        rating: 4.9,
        reviews: 67,
        images: "images/oneplus10.png",
        emoji: "📱",
        brand: "OnePlus",
        model: "10",
        description: "Latest OnePlus 10 premium custom cover"
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = productsData;
}
