// ==================== SIMPLE DATABASE SYSTEM ====================
// This uses localStorage to store ads locally in the browser

class AdsDatabase {
    constructor() {
        this.dbKey = 'adsLankaMart_ads';
        this.initializeSampleData();
    }

    // Initialize with sample data if empty
    initializeSampleData() {
        if (!localStorage.getItem(this.dbKey)) {
            const sampleAds = [
                {
                    id: 1,
                    title: 'iPhone 13 Pro - Excellent Condition',
                    description: 'Used iPhone 13 Pro in excellent condition. All original accessories included. No scratches or damage.',
                    price: 145000,
                    category: 'phones',
                    condition: 'like-new',
                    location: 'colombo',
                    images: ['📱'],
                    seller: {
                        name: 'John Silva',
                        phone: '+94 71 234 5678',
                        email: 'john@email.com'
                    },
                    posted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 245,
                    status: 'active'
                },
                {
                    id: 2,
                    title: 'Honda Civic 2018 - Manual',
                    description: 'Well maintained Honda Civic 2018. Full service history available. Recently serviced.',
                    price: 2500000,
                    category: 'vehicles',
                    condition: 'used',
                    location: 'gampaha',
                    images: ['🚗'],
                    seller: {
                        name: 'Rohan Perera',
                        phone: '+94 77 456 7890',
                        email: 'rohan@email.com'
                    },
                    posted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 512,
                    status: 'active'
                },
                {
                    id: 3,
                    title: 'Dell Laptop - Gaming Ready',
                    description: 'Dell laptop with Intel i7, 16GB RAM, 512GB SSD. Perfect for gaming and professional work.',
                    price: 185000,
                    category: 'electronics',
                    condition: 'like-new',
                    location: 'colombo',
                    images: ['💻'],
                    seller: {
                        name: 'Samantha Fox',
                        phone: '+94 76 789 0123',
                        email: 'samantha@email.com'
                    },
                    posted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 189,
                    status: 'active'
                },
                {
                    id: 4,
                    title: 'Apartment for Rent - Colombo 3',
                    description: 'Spacious 2-bedroom apartment with modern amenities. Walking distance to shops and restaurants.',
                    price: 85000,
                    category: 'property',
                    condition: 'new',
                    location: 'colombo',
                    images: ['🏠'],
                    seller: {
                        name: 'Kemal Hassan',
                        phone: '+94 72 012 3456',
                        email: 'kemal@email.com'
                    },
                    posted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 342,
                    status: 'active'
                },
                {
                    id: 5,
                    title: 'Software Developer - Remote Position',
                    description: 'Full-time remote position for experienced developers. Competitive salary and benefits.',
                    price: 150000,
                    category: 'jobs',
                    condition: 'new',
                    location: 'colombo',
                    images: ['💼'],
                    seller: {
                        name: 'Tech Innovations',
                        phone: '+94 11 234 5678',
                        email: 'hr@techinnovations.lk'
                    },
                    posted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 156,
                    status: 'active'
                },
                {
                    id: 6,
                    title: 'Designer Dress - Brand New',
                    description: 'Beautiful designer dress, never worn. Perfect for special occasions.',
                    price: 12000,
                    category: 'fashion',
                    condition: 'new',
                    location: 'colombo',
                    images: ['👗'],
                    seller: {
                        name: 'Fashion Hub',
                        phone: '+94 70 345 6789',
                        email: 'info@fashionhub.lk'
                    },
                    posted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 98,
                    status: 'active'
                },
                {
                    id: 7,
                    title: 'Wooden Sofa Set',
                    description: 'Beautiful wooden sofa set with comfortable cushions. Good condition.',
                    price: 45000,
                    category: 'furniture',
                    condition: 'used',
                    location: 'gampaha',
                    images: ['🛋️'],
                    seller: {
                        name: 'Furniture World',
                        phone: '+94 73 456 7890',
                        email: 'sales@furnitureworld.lk'
                    },
                    posted: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 134,
                    status: 'active'
                },
                {
                    id: 8,
                    title: 'Home Painting Services',
                    description: 'Professional painting services. We use high-quality paints and materials. Free quotes.',
                    price: 0,
                    category: 'services',
                    condition: 'new',
                    location: 'kandy',
                    images: ['🔧'],
                    seller: {
                        name: 'Paint Masters',
                        phone: '+94 74 567 8901',
                        email: 'info@paintmasters.lk'
                    },
                    posted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                    views: 67,
                    status: 'active'
                }
            ];

            localStorage.setItem(this.dbKey, JSON.stringify(sampleAds));
        }
    }

    // Get all ads
    getAllAds() {
        const data = localStorage.getItem(this.dbKey);
        return data ? JSON.parse(data) : [];
    }

    // Get ad by ID
    getAdById(id) {
        const ads = this.getAllAds();
        return ads.find(ad => ad.id === id);
    }

    // Add new ad
    addAd(ad) {
        const ads = this.getAllAds();
        const newAd = {
            id: ads.length > 0 ? Math.max(...ads.map(a => a.id)) + 1 : 1,
            ...ad,
            posted: new Date().toISOString(),
            views: 0,
            status: 'active'
        };
        ads.push(newAd);
        localStorage.setItem(this.dbKey, JSON.stringify(ads));
        return newAd;
    }

    // Update ad
    updateAd(id, updates) {
        const ads = this.getAllAds();
        const index = ads.findIndex(ad => ad.id === id);
        if (index !== -1) {
            ads[index] = { ...ads[index], ...updates };
            localStorage.setItem(this.dbKey, JSON.stringify(ads));
            return ads[index];
        }
        return null;
    }

    // Delete ad
    deleteAd(id) {
        const ads = this.getAllAds();
        const filtered = ads.filter(ad => ad.id !== id);
        localStorage.setItem(this.dbKey, JSON.stringify(filtered));
        return true;
    }

    // Search ads
    searchAds(query) {
        const ads = this.getAllAds();
        const lowerQuery = query.toLowerCase();
        return ads.filter(ad =>
            ad.title.toLowerCase().includes(lowerQuery) ||
            ad.description.toLowerCase().includes(lowerQuery)
        );
    }

    // Filter ads
    filterAds(filters) {
        let ads = this.getAllAds();

        if (filters.category) {
            ads = ads.filter(ad => ad.category === filters.category);
        }

        if (filters.location) {
            ads = ads.filter(ad => ad.location === filters.location);
        }

        if (filters.minPrice !== undefined) {
            ads = ads.filter(ad => ad.price >= filters.minPrice);
        }

        if (filters.maxPrice !== undefined) {
            ads = ads.filter(ad => ad.price <= filters.maxPrice);
        }

        if (filters.condition && filters.condition.length > 0) {
            ads = ads.filter(ad => filters.condition.includes(ad.condition));
        }

        return ads;
    }

    // Get ads by category
    getAdsByCategory(category) {
        const ads = this.getAllAds();
        return ads.filter(ad => ad.category === category);
    }

    // Get featured ads (most viewed)
    getFeaturedAds(limit = 8) {
        const ads = this.getAllAds();
        return ads.sort((a, b) => b.views - a.views).slice(0, limit);
    }

    // Increment view count
    incrementViews(id) {
        const ad = this.getAdById(id);
        if (ad) {
            this.updateAd(id, { views: (ad.views || 0) + 1 });
        }
    }

    // Get category counts
    getCategoryCounts() {
        const ads = this.getAllAds();
        const counts = {};

        ads.forEach(ad => {
            counts[ad.category] = (counts[ad.category] || 0) + 1;
        });

        return counts;
    }

    // Get user's ads
    getUserAds(userPhone) {
        const ads = this.getAllAds();
        return ads.filter(ad => ad.seller.phone === userPhone);
    }
}

// Initialize database
const db = new AdsDatabase();
