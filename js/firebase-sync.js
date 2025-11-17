// ==================== FIREBASE CLOUD DATABASE INTEGRATION ====================
// Free cloud database - Everyone's ads visible to everyone automatically
// No server costs, no sharing codes needed

class FirebaseSync {
    constructor() {
        // Firebase configuration (FREE tier)
        this.config = {
            apiKey: "AIzaSyAKpKV_xbItV7xhkX0Pha_C9MbOBDdmwpU",
            authDomain: "ads-lanka-mart.firebaseapp.com",
            databaseURL: "https://ads-lanka-mart-default-rtdb.asia-southeast1.firebasedatabase.app",
            projectId: "ads-lanka-mart",
            storageBucket: "ads-lanka-mart.firebasestorage.app",
            messagingSenderId: "352136270638",
            appId: "1:352136270638:web:f8c862fdbfdeda560760bf"
        };
        
        this.isFirebaseReady = false;
        this.db = null;
        this.initFirebaseWithDelay();
    }

    // Initialize Firebase with a small delay to ensure SDK is loaded
    initFirebaseWithDelay() {
        if (typeof firebase !== 'undefined') {
            this.initFirebase();
        } else {
            // Wait for Firebase SDK to load
            setTimeout(() => this.initFirebaseWithDelay(), 100);
        }
    }

    // Initialize Firebase
    initFirebase() {
        // Check if Firebase is already loaded
        if (typeof firebase !== 'undefined' && !this.isFirebaseReady) {
            try {
                firebase.initializeApp(this.config);
                this.db = firebase.database();
                this.isFirebaseReady = true;
                console.log('✅ Firebase connected to cloud database!');
            } catch (error) {
                if (error.code !== 'app/duplicate-app') {
                    console.log('ℹ️ Firebase error (using local storage fallback):', error.message);
                    this.useLocalStorageFallback();
                } else {
                    // App already initialized
                    this.db = firebase.database();
                    this.isFirebaseReady = true;
                    console.log('✅ Firebase already initialized!');
                }
            }
        } else if (!this.isFirebaseReady) {
            console.log('ℹ️ Firebase SDK not loaded yet, using local storage');
            this.useLocalStorageFallback();
        }
    }

    // Fallback to localStorage if Firebase not available
    useLocalStorageFallback() {
        this.isFirebaseReady = false;
        console.log('💾 Using local storage fallback (sync with localStorage)');
    }

    // Save ad to cloud (automatically visible to everyone)
    saveAdToCloud(ad) {
        if (this.isFirebaseReady) {
            try {
                const adsRef = this.db.ref('ads/' + ad.id);
                adsRef.set(ad, (error) => {
                    if (error) {
                        console.log('Error saving to cloud:', error);
                        this.saveToLocalStorage(ad);
                    } else {
                        console.log('✅ Ad saved to cloud! Visible to everyone now!');
                    }
                });
            } catch (error) {
                console.log('Firebase sync error, saving locally:', error);
                this.saveToLocalStorage(ad);
            }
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

    // Get all ads from cloud (for everyone to see)
    getAllCloudAds(callback) {
        if (this.isFirebaseReady) {
            try {
                const adsRef = this.db.ref('ads');
                adsRef.on('value', (snapshot) => {
                    const ads = snapshot.val() || {};
                    const adArray = Object.values(ads);
                    callback(adArray);
                });
            } catch (error) {
                console.log('Firebase error:', error);
                this.getAllLocalAds(callback);
            }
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

    // Delete ad from cloud
    deleteAdFromCloud(adId) {
        if (this.isFirebaseReady) {
            try {
                const adsRef = this.db.ref('ads/' + adId);
                adsRef.remove((error) => {
                    if (error) {
                        console.log('Error deleting from cloud:', error);
                        this.deleteFromLocalStorage(adId);
                    } else {
                        console.log('✅ Ad deleted from cloud!');
                    }
                });
            } catch (error) {
                console.log('Firebase delete error:', error);
                this.deleteFromLocalStorage(adId);
            }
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

    // Update ad in cloud
    updateAdInCloud(adId, updates) {
        if (this.isFirebaseReady) {
            try {
                const adsRef = this.db.ref('ads/' + adId);
                adsRef.update(updates, (error) => {
                    if (error) {
                        console.log('Error updating cloud:', error);
                        this.updateInLocalStorage(adId, updates);
                    } else {
                        console.log('✅ Ad updated in cloud!');
                    }
                });
            } catch (error) {
                console.log('Firebase update error:', error);
                this.updateInLocalStorage(adId, updates);
            }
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

    // Listen for real-time updates
    listenForUpdates(callback) {
        if (this.isFirebaseReady) {
            try {
                const adsRef = this.db.ref('ads');
                adsRef.on('child_added', (snapshot) => {
                    const ad = snapshot.val();
                    callback('added', ad);
                });
                adsRef.on('child_changed', (snapshot) => {
                    const ad = snapshot.val();
                    callback('updated', ad);
                });
                adsRef.on('child_removed', (snapshot) => {
                    const adId = snapshot.key;
                    callback('deleted', adId);
                });
            } catch (error) {
                console.log('Firebase listener error:', error);
            }
        } else {
            console.log('ℹ️ Cloud sync not available, using polling');
        }
    }

    // Get database status
    getStatus() {
        return {
            firebaseReady: this.isFirebaseReady,
            message: this.isFirebaseReady ? 
                '✅ Connected to cloud database' : 
                '💾 Using local storage (cloud not available)'
        };
    }
}

// Initialize cloud sync
const firebaseSync = new FirebaseSync();

// Auto-sync ads when posted
function autoSyncToCloud(ad) {
    if (firebaseSync.isFirebaseReady) {
        firebaseSync.saveAdToCloud(ad);
    } else {
        // Fallback to localStorage
        firebaseSync.saveToLocalStorage(ad);
    }
}
