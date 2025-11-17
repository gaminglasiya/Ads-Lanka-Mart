// ==================== BROWSE.JS - BROWSE PAGE ====================

let currentListings = [];
let filteredListings = [];

document.addEventListener('DOMContentLoaded', function() {
    loadInitialListings();
    applyFiltersFromUrl();
});

function loadInitialListings() {
    currentListings = db.getAllAds();
    filteredListings = currentListings;
    displayListings();
}

function applyFiltersFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');

    if (category) {
        document.getElementById('categoryFilter').value = category;
    }

    if (search) {
        document.getElementById('searchInput').value = search;
    }

    applyFilters();
}

function performSearch() {
    applyFilters();
}

function applyFilters() {
    const searchQuery = document.getElementById('searchInput').value.trim();
    const category = document.getElementById('categoryFilter').value;
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    const location = document.getElementById('locationFilter').value;

    // Get selected conditions
    const conditionCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]:checked');
    const conditions = Array.from(conditionCheckboxes).map(cb => cb.value);

    let results = currentListings;

    // Apply search
    if (searchQuery) {
        results = results.filter(ad =>
            ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ad.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    // Apply filters
    if (category) {
        results = results.filter(ad => ad.category === category);
    }

    if (location) {
        results = results.filter(ad => ad.location === location);
    }

    results = results.filter(ad => ad.price >= minPrice && ad.price <= maxPrice);

    if (conditions.length > 0) {
        results = results.filter(ad => conditions.includes(ad.condition));
    }

    // Apply sort
    const sortBy = document.getElementById('sortBy').value;
    results = sortListings(results, sortBy);

    filteredListings = results;
    displayListings();
    updateListingsTitle();
}

function sortListings(listings, sortBy) {
    const sorted = [...listings];

    switch (sortBy) {
        case 'latest':
            return sorted.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        default:
            return sorted;
    }
}

function applySort() {
    applyFilters();
}

function displayListings() {
    const container = document.getElementById('listingsContainer');
    const noResults = document.getElementById('noResults');

    if (!container) return;

    if (filteredListings.length === 0) {
        container.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    container.style.display = 'grid';
    noResults.style.display = 'none';

    container.innerHTML = filteredListings.map(ad => `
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

function updateListingsTitle() {
    const title = document.getElementById('listingsTitle');
    if (title) {
        if (filteredListings.length === 0) {
            title.textContent = 'No Ads Found';
        } else {
            title.textContent = `${filteredListings.length} Ads Found`;
        }
    }
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('locationFilter').value = '';
    document.querySelectorAll('.filter-group input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('sortBy').value = 'latest';

    filteredListings = currentListings;
    displayListings();
    updateListingsTitle();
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
