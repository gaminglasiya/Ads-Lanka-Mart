// ==================== SHARE.JS - EXPORT/IMPORT ADS ====================

// Export all ads as JSON file
function exportAdsAsFile() {
    const ads = db.getAllAds();
    
    if (ads.length === 0) {
        alert('No ads to export!');
        return;
    }

    const dataStr = JSON.stringify(ads, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `ads-lanka-mart-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    alert(`✅ Exported ${ads.length} ads successfully!`);
}

// Import ads from JSON file
function importAdsFromFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedAds = JSON.parse(e.target.result);
            
            if (!Array.isArray(importedAds)) {
                alert('❌ Invalid file format!');
                return;
            }

            // Ask user if they want to merge or replace
            const merge = confirm(`Found ${importedAds.length} ads.\n\nClick OK to ADD these ads\nClick Cancel to REPLACE all ads`);
            
            if (!merge) {
                // Replace mode
                localStorage.setItem(db.dbKey, JSON.stringify(importedAds));
                alert(`✅ Imported ${importedAds.length} ads (replaced all existing ads)`);
            } else {
                // Merge mode
                const existingAds = db.getAllAds();
                const mergedAds = [...existingAds];
                
                importedAds.forEach(importedAd => {
                    // Check if ad with same ID exists
                    const exists = mergedAds.find(a => a.id === importedAd.id);
                    if (!exists) {
                        mergedAds.push(importedAd);
                    }
                });
                
                localStorage.setItem(db.dbKey, JSON.stringify(mergedAds));
                alert(`✅ Imported ${importedAds.length} ads (merged with existing)`);
            }

            // Reload page to show new ads
            location.reload();
        } catch (error) {
            alert('❌ Error importing file: ' + error.message);
        }
    };
    reader.readAsText(file);
}

// Copy all ads as text
function copyAdsAsText() {
    const ads = db.getAllAds();
    
    if (ads.length === 0) {
        alert('No ads to copy!');
        return;
    }

    const text = ads.map(ad => `
Title: ${ad.title}
Price: Rs ${ad.price}
Category: ${ad.category}
Location: ${ad.location}
Seller: ${ad.seller.name}
Phone: ${ad.seller.phone}
Description: ${ad.description}
${'-'.repeat(50)}
    `).join('\n');

    navigator.clipboard.writeText(text).then(() => {
        alert('✅ All ads copied to clipboard!');
    }).catch(() => {
        alert('❌ Failed to copy to clipboard');
    });
}

// Get shareable link with encoded ads
function getShareableLink() {
    const ads = db.getAllAds();
    
    if (ads.length === 0) {
        alert('No ads to share!');
        return;
    }

    // Create a shareable string (limited to essential data)
    const shareData = ads.map(ad => ({
        t: ad.title,
        p: ad.price,
        c: ad.category,
        l: ad.location,
        s: ad.seller.name,
        h: ad.seller.phone,
        d: ad.description
    }));

    const encoded = btoa(JSON.stringify(shareData));
    const baseUrl = window.location.origin + window.location.pathname.split('/').slice(0, -1).join('/') + '/index.html';
    const shareUrl = `${baseUrl}?import=${encoded}`;

    // Copy to clipboard and show
    const textarea = document.createElement('textarea');
    textarea.value = shareUrl;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);

    alert('✅ Share link copied to clipboard!\n\nPaste this link to share ads with others.');
}

// Load ads from URL parameter
function loadFromShareableLink() {
    const params = new URLSearchParams(window.location.search);
    const importParam = params.get('import');

    if (importParam) {
        try {
            const shareData = JSON.parse(atob(importParam));
            
            // Convert back to full ad format
            const ads = shareData.map((item, index) => ({
                id: db.getAllAds().length + index + 1,
                title: item.t,
                price: item.p,
                category: item.c,
                location: item.l,
                seller: {
                    name: item.s,
                    phone: item.h,
                    email: ''
                },
                description: item.d,
                images: ['📦'],
                posted: new Date().toISOString(),
                views: 0,
                status: 'active'
            }));

            // Import the ads
            const existingAds = db.getAllAds();
            const mergedAds = [...existingAds];

            ads.forEach(ad => {
                const exists = mergedAds.find(a => a.id === ad.id);
                if (!exists) {
                    mergedAds.push(ad);
                }
            });

            localStorage.setItem(db.dbKey, JSON.stringify(mergedAds));
            
            // Remove import param from URL
            window.history.replaceState({}, document.title, window.location.pathname);
            
            alert(`✅ Imported ${ads.length} ads from shared link!`);
            location.reload();
        } catch (error) {
            console.error('Error loading shared ads:', error);
        }
    }
}

// Get sync code (simple text code to share)
function generateSyncCode() {
    const ads = db.getAllAds();
    
    if (ads.length === 0) {
        alert('No ads to sync!');
        return;
    }

    // Create a simple hash/code
    const code = Math.random().toString(36).substring(2, 15).toUpperCase();
    
    // Store in a shared location (for demo, just show the code)
    localStorage.setItem(`sync-code-${code}`, JSON.stringify(ads));
    
    alert(`✅ Sync Code Generated: ${code}\n\nShare this code with others.\nThey can paste it in "Import Ads" to get all your ads.`);
    
    // Copy to clipboard
    navigator.clipboard.writeText(code);
}

// Restore ads from sync code
function restoreFromSyncCode() {
    const code = prompt('Enter the sync code you want to restore:');
    
    if (!code) return;

    const syncedAds = localStorage.getItem(`sync-code-${code.toUpperCase()}`);
    
    if (!syncedAds) {
        alert('❌ Sync code not found!');
        return;
    }

    try {
        const ads = JSON.parse(syncedAds);
        localStorage.setItem(db.dbKey, JSON.stringify(ads));
        alert(`✅ Restored ${ads.length} ads!`);
        location.reload();
    } catch (error) {
        alert('❌ Error restoring ads: ' + error.message);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadFromShareableLink();
});
