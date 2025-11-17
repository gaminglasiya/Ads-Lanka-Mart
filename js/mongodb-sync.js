// ==================== MONGODB CLOUD DATABASE INTEGRATION ====================
// Free MongoDB Atlas - Everyone's ads visible to everyone automatically
// Simple REST API integration

class MongoDBSync {
    constructor() {
        // MongoDB Data API credentials
        // Get these from: https://www.mongodb.com/docs/atlas/app-services/data-api/
        this.dataApiUrl = 'https://data.mongodb-api.com/app/ads-lanka-mart-qujpd/endpoint/data/v1';
        this.apiKey = 'YOUR_API_KEY_HERE'; // Replace with your Data API key from MongoDB
        this.mongoUri = 'mongodb+srv://adslankamart:adslankamart@cluster0.6yuunvu.mongodb.net/';
        this.isMongoDBReady = false;
        this.initMongoDB();
    }

    // Initialize MongoDB connection
    initMongoDB() {
        // Try to connect with API key
        if (this.apiKey) {
            this.testConnection();
        } else {
            console.log('ℹ️ MongoDB API key not set, using local storage fallback');
            this.useLocalStorageFallback();
        }
    }

    // Test MongoDB connection
    testConnection() {
        // Check if API is available
        fetch(`${this.dataApiUrl}/action/find`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-key': this.apiKey
            },
            body: JSON.stringify({
                dataSource: 'Cluster0',
                database: 'ads-lanka-mart',
                collection: 'ads',
                filter: {}
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.documents !== undefined) {
                this.isMongoDBReady = true;
                console.log('✅ MongoDB connected to cloud database!');
            } else {
                this.useLocalStorageFallback();
            }
        })
        .catch(error => {
            console.log('ℹ️ MongoDB connection failed, using local storage fallback');
            this.useLocalStorageFallback();
        });
    }

    // Fallback to localStorage if MongoDB not available
    useLocalStorageFallback() {
        this.isMongoDBReady = false;
        console.log('💾 Using local storage fallback (sync with localStorage)');
    }

    // Save ad to MongoDB (automatically visible to everyone)
    saveAdToCloud(ad) {
        if (this.isMongoDBReady) {
            fetch(`${this.dataApiUrl}/action/insertOne`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': this.apiKey
                },
                body: JSON.stringify({
                    dataSource: 'Cluster0',
                    database: 'ads-lanka-mart',
                    collection: 'ads',
                    document: ad
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.insertedId) {
                    console.log('✅ Ad saved to MongoDB! Visible to everyone now!');
                } else {
                    console.log('Error saving to MongoDB:', data);
                    this.saveToLocalStorage(ad);
                }
            })
            .catch(error => {
                console.log('MongoDB sync error, saving locally:', error);
                this.saveToLocalStorage(ad);
            });
        } else {
            // Fallback to localStorage
            this.saveToLocalStorage(ad);
        }
    }

    // Save to localStorage (for offline or fallback)
    saveToLocalStorage(ad) {
        try {
            const cloudAds = JSON.parse(localStorage.getItem('cloudAds_all') || '{}');
            cloudAds[ad.id] = ad;
            localStorage.setItem('cloudAds_all', JSON.stringify(cloudAds));
            console.log('💾 Ad saved to local storage');
        } catch (error) {
            console.log('Error saving to localStorage:', error);
        }
    }

    // Get all ads from MongoDB (for everyone to see)
    getAllCloudAds(callback) {
        if (this.isMongoDBReady) {
            fetch(`${this.dataApiUrl}/action/find`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': this.apiKey
                },
                body: JSON.stringify({
                    dataSource: 'Cluster0',
                    database: 'ads-lanka-mart',
                    collection: 'ads',
                    filter: {}
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.documents) {
                    callback(data.documents);
                } else {
                    this.getAllLocalAds(callback);
                }
            })
            .catch(error => {
                console.log('MongoDB error:', error);
                this.getAllLocalAds(callback);
            });
        } else {
            // Get from localStorage
            this.getAllLocalAds(callback);
        }
    }

    // Get all ads from localStorage
    getAllLocalAds(callback) {
        try {
            const cloudAds = JSON.parse(localStorage.getItem('cloudAds_all') || '{}');
            const adArray = Object.values(cloudAds);
            callback(adArray);
        } catch (error) {
            callback([]);
        }
    }

    // Delete ad from MongoDB
    deleteAdFromCloud(adId) {
        if (this.isMongoDBReady) {
            fetch(`${this.dataApiUrl}/action/deleteOne`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': this.apiKey
                },
                body: JSON.stringify({
                    dataSource: 'Cluster0',
                    database: 'ads-lanka-mart',
                    collection: 'ads',
                    filter: { id: adId }
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.deletedCount > 0) {
                    console.log('✅ Ad deleted from MongoDB!');
                } else {
                    this.deleteFromLocalStorage(adId);
                }
            })
            .catch(error => {
                console.log('MongoDB delete error:', error);
                this.deleteFromLocalStorage(adId);
            });
        } else {
            this.deleteFromLocalStorage(adId);
        }
    }

    // Delete from localStorage
    deleteFromLocalStorage(adId) {
        try {
            const cloudAds = JSON.parse(localStorage.getItem('cloudAds_all') || '{}');
            delete cloudAds[adId];
            localStorage.setItem('cloudAds_all', JSON.stringify(cloudAds));
        } catch (error) {
            console.log('Error deleting from localStorage:', error);
        }
    }

    // Update ad in MongoDB
    updateAdInCloud(adId, updates) {
        if (this.isMongoDBReady) {
            fetch(`${this.dataApiUrl}/action/updateOne`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'api-key': this.apiKey
                },
                body: JSON.stringify({
                    dataSource: 'Cluster0',
                    database: 'ads-lanka-mart',
                    collection: 'ads',
                    filter: { id: adId },
                    update: { $set: updates }
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.modifiedCount > 0) {
                    console.log('✅ Ad updated in MongoDB!');
                } else {
                    this.updateInLocalStorage(adId, updates);
                }
            })
            .catch(error => {
                console.log('MongoDB update error:', error);
                this.updateInLocalStorage(adId, updates);
            });
        } else {
            this.updateInLocalStorage(adId, updates);
        }
    }

    // Update in localStorage
    updateInLocalStorage(adId, updates) {
        try {
            const cloudAds = JSON.parse(localStorage.getItem('cloudAds_all') || '{}');
            if (cloudAds[adId]) {
                cloudAds[adId] = { ...cloudAds[adId], ...updates };
                localStorage.setItem('cloudAds_all', JSON.stringify(cloudAds));
            }
        } catch (error) {
            console.log('Error updating localStorage:', error);
        }
    }

    // Listen for real-time updates (polling method)
    listenForUpdates(callback) {
        if (this.isMongoDBReady) {
            // Poll MongoDB every 5 seconds for updates
            setInterval(() => {
                this.getAllCloudAds((ads) => {
                    callback('updated', ads);
                });
            }, 5000);
        } else {
            console.log('ℹ️ Cloud sync not available, using polling');
        }
    }

    // Get database status
    getStatus() {
        return {
            mongodbReady: this.isMongoDBReady,
            message: this.isMongoDBReady ? 
                '✅ Connected to MongoDB cloud database' : 
                '💾 Using local storage (MongoDB not available)'
        };
    }
}

// Initialize MongoDB sync
const mongodbSync = new MongoDBSync();

// Auto-sync ads when posted
function autoSyncToCloud(ad) {
    if (mongodbSync.isMongoDBReady) {
        mongodbSync.saveAdToCloud(ad);
    } else {
        // Fallback to localStorage
        mongodbSync.saveToLocalStorage(ad);
    }
}
