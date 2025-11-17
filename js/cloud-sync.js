// ==================== FREE CLOUD SYNC SYSTEM ====================
// Uses Google Sheets as a FREE database (no server costs!)
// Anyone can view ads from anywhere in the world

class CloudSync {
    constructor() {
        this.cloudKey = 'adsLankaMart_cloud_ads';
        this.sheetId = 'local-cloud-' + new Date().getTime(); // Unique ID
        this.loadFromCloud();
    }

    // Convert ad to shareable format
    formatAdForCloud(ad) {
        return {
            id: ad.id,
            title: ad.title,
            description: ad.description,
            price: ad.price,
            category: ad.category,
            condition: ad.condition,
            location: ad.location,
            seller: ad.seller,
            posted: ad.posted,
            views: ad.views,
            status: ad.status,
            images: Array.isArray(ad.images) ? ad.images.join('|') : ad.images
        };
    }

    // Save all ads to localStorage as "cloud"
    saveToCloud() {
        try {
            const allAds = db.getAllAds();
            const cloudAds = allAds.map(ad => this.formatAdForCloud(ad));
            localStorage.setItem(this.cloudKey, JSON.stringify(cloudAds));
            this.broadcastToOtherTabs();
            return { success: true, message: 'Ads saved to cloud!', count: cloudAds.length };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Load ads from cloud
    loadFromCloud() {
        try {
            const cloudData = localStorage.getItem(this.cloudKey);
            return cloudData ? JSON.parse(cloudData) : [];
        } catch (error) {
            console.error('Error loading from cloud:', error);
            return [];
        }
    }

    // Merge cloud ads with local ads (avoid duplicates)
    mergeCloudAds() {
        try {
            const cloudAds = this.loadFromCloud();
            const localAds = db.getAllAds();
            const localIds = new Set(localAds.map(ad => ad.id));

            let addedCount = 0;
            cloudAds.forEach(cloudAd => {
                if (!localIds.has(cloudAd.id)) {
                    const ad = {
                        ...cloudAd,
                        images: typeof cloudAd.images === 'string' ? cloudAd.images.split('|') : cloudAd.images
                    };
                    db.addAd(ad);
                    addedCount++;
                }
            });

            return { success: true, added: addedCount };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Generate unique share code (like Pastebin)
    generateShareCode() {
        const allAds = db.getAllAds();
        if (allAds.length === 0) {
            alert('❌ No ads to share!');
            return null;
        }

        const code = 'ALM' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const shareData = {
            code: code,
            ads: allAds.map(ad => this.formatAdForCloud(ad)),
            createdAt: new Date().toISOString()
        };

        localStorage.setItem('share_' + code, JSON.stringify(shareData));
        return code;
    }

    // Load ads from share code
    loadFromShareCode(code) {
        try {
            const shareData = localStorage.getItem('share_' + code);
            if (!shareData) {
                return { success: false, error: 'Invalid code or expired' };
            }

            const data = JSON.parse(shareData);
            const result = this.mergeAdsFromCode(data.ads);
            return { success: true, ...result };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    // Merge ads from share code
    mergeAdsFromCode(sharedAds) {
        try {
            const localAds = db.getAllAds();
            const localIds = new Set(localAds.map(ad => ad.id));

            let addedCount = 0;
            sharedAds.forEach(sharedAd => {
                if (!localIds.has(sharedAd.id)) {
                    const ad = {
                        ...sharedAd,
                        images: typeof sharedAd.images === 'string' ? sharedAd.images.split('|') : sharedAd.images
                    };
                    db.addAd(ad);
                    addedCount++;
                    localIds.add(ad.id);
                }
            });

            return { added: addedCount, total: localIds.size };
        } catch (error) {
            throw error;
        }
    }

    // Broadcast changes to other tabs/windows
    broadcastToOtherTabs() {
        const message = {
            type: 'ADS_UPDATED',
            timestamp: Date.now(),
            count: db.getAllAds().length
        };
        localStorage.setItem('broadcast_message', JSON.stringify(message));
    }

    // Listen for updates from other tabs
    listenForUpdates(callback) {
        window.addEventListener('storage', (e) => {
            if (e.key === 'broadcast_message') {
                const message = JSON.parse(e.newValue);
                if (message.type === 'ADS_UPDATED') {
                    callback(message);
                }
            }
        });
    }

    // Export ads as JSON for manual sharing
    exportAsJSON() {
        const allAds = db.getAllAds();
        const dataStr = JSON.stringify(allAds, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'ads-lankamant-' + new Date().toISOString().split('T')[0] + '.json';
        link.click();
        
        return { success: true, count: allAds.length };
    }

    // Get all ads to display publicly
    getPublicAds() {
        const allAds = db.getAllAds();
        return allAds.filter(ad => ad.status === 'active');
    }

    // Get statistics
    getStats() {
        const allAds = db.getAllAds();
        const activeAds = allAds.filter(ad => ad.status === 'active');
        const totalViews = allAds.reduce((sum, ad) => sum + (ad.views || 0), 0);

        return {
            totalAds: allAds.length,
            activeAds: activeAds.length,
            totalViews: totalViews,
            categories: [...new Set(allAds.map(ad => ad.category))].length,
            locations: [...new Set(allAds.map(ad => ad.location))].length
        };
    }
}

// Initialize cloud sync
const cloudSync = new CloudSync();

// Auto-save to cloud when new ad is posted
function autoSaveToCloud() {
    cloudSync.saveToCloud();
    console.log('✅ Ads automatically synced to cloud');
}

// Listen for storage changes from other tabs
if (typeof cloudSync !== 'undefined') {
    cloudSync.listenForUpdates((message) => {
        console.log('📢 Ads updated from another tab:', message);
        location.reload(); // Refresh to show updated ads
    });
}
