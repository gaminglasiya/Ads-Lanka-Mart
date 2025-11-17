// ==================== MAIN.JS - HOME PAGE ====================

// Load featured listings on home page
document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedListings();
    updateCategoryCounts();
});

function loadFeaturedListings() {
    const featured = db.getFeaturedAds(8);
    const container = document.getElementById('featuredListings');
    
    if (!container) return;
    
    if (featured.length === 0) {
        container.innerHTML = '<p class="no-results">No ads available yet</p>';
        return;
    }

    container.innerHTML = featured.map(ad => `
        <a href="ad-detail.html?id=${ad.id}" class="listing-card">
            <div class="listing-image" style="font-size: 100px; display: flex; align-items: center; justify-content: center;">
                ${ad.images[0] || '📦'}
            </div>
            <div class="listing-content">
                <h3 class="listing-title">${escapeHtml(ad.title)}</h3>
                <div class="listing-price">Rs ${formatPrice(ad.price)}</div>
                <div class="listing-meta">
                    <span class="listing-location">${capitalizeText(ad.location)}</span>
                    <span class="listing-date">${getTimeAgo(ad.posted)}</span>
                </div>
            </div>
        </a>
    `).join('');
}

function updateCategoryCounts() {
    const counts = db.getCategoryCounts();
    const categories = [
        'vehicles', 'phones', 'electronics', 'property',
        'jobs', 'fashion', 'furniture', 'services'
    ];

    categories.forEach(cat => {
        const element = document.getElementById(`${cat}-count`);
        if (element) {
            element.textContent = `${counts[cat] || 0} ads`;
        }
    });
}

function performSearch() {
    const searchInput = document.getElementById('heroSearch');
    const query = searchInput.value.trim();
    if (query) {
        window.location.href = `browse.html?search=${encodeURIComponent(query)}`;
    }
}

// ==================== UTILITY FUNCTIONS ====================

function formatPrice(price) {
    return price.toLocaleString('en-LK');
}

function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + 'y ago';
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + 'm ago';
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + 'd ago';
    
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + 'h ago';
    
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + 'min ago';
    
    return 'just now';
}

function capitalizeText(text) {
    return text
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Allow Enter key in search
document.addEventListener('DOMContentLoaded', function() {
    const heroSearch = document.getElementById('heroSearch');
    if (heroSearch) {
        heroSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
});
