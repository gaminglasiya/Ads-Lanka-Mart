// ==================== AD-DETAIL.JS - AD DETAIL PAGE ====================

let currentAd = null;

document.addEventListener('DOMContentLoaded', function() {
    loadAdDetails();
});

function loadAdDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const adId = parseInt(urlParams.get('id'));

    if (!adId) {
        window.location.href = 'browse.html';
        return;
    }

    currentAd = db.getAdById(adId);

    if (!currentAd) {
        window.location.href = 'browse.html';
        return;
    }

    // Increment view count
    db.incrementViews(adId);

    displayAdDetails();
    displayRelatedAds();
}

function displayAdDetails() {
    // Main image
    const mainImage = document.getElementById('mainImage');
    if (mainImage && currentAd.images.length > 0) {
        mainImage.src = currentAd.images[0];
        mainImage.style.fontSize = '100px';
        mainImage.style.display = 'flex';
        mainImage.style.alignItems = 'center';
        mainImage.style.justifyContent = 'center';
    }

    // Thumbnails
    const thumbnails = document.getElementById('thumbnails');
    if (thumbnails && currentAd.images.length > 0) {
        thumbnails.innerHTML = currentAd.images.map((img, index) => `
            <div class="thumbnail" onclick="changeMainImage(${index})">
                <img src="${img}" alt="Thumbnail ${index + 1}" style="font-size: 50px;">
            </div>
        `).join('');
    }

    // Title and price
    document.getElementById('adTitle').textContent = currentAd.title;
    document.getElementById('adPrice').textContent = `Rs ${formatPrice(currentAd.price)}`;
    document.getElementById('adCondition').textContent = capitalizeText(currentAd.condition);

    // Details
    document.getElementById('adCategory').textContent = capitalizeText(currentAd.category);
    document.getElementById('adLocation').textContent = capitalizeText(currentAd.location);
    document.getElementById('adDate').textContent = formatDate(currentAd.posted);
    document.getElementById('adId').textContent = `#${currentAd.id}`;

    // Description
    document.getElementById('adDescription').textContent = currentAd.description;

    // Seller info
    document.getElementById('sellerName').textContent = currentAd.seller.name;
    document.getElementById('sellerLocation').textContent = capitalizeText(currentAd.location);

    // Contact details
    const contactDetails = document.getElementById('sellerContactDetails');
    contactDetails.innerHTML = `
        <p><strong>Phone:</strong> <a href="tel:${currentAd.seller.phone}">${currentAd.seller.phone}</a></p>
        ${currentAd.seller.email ? `<p><strong>Email:</strong> <a href="mailto:${currentAd.seller.email}">${currentAd.seller.email}</a></p>` : ''}
    `;
}

function changeMainImage(index) {
    const mainImage = document.getElementById('mainImage');
    if (mainImage && currentAd.images[index]) {
        mainImage.src = currentAd.images[index];
    }

    // Update thumbnail selection visual
    document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
        if (i === index) {
            thumb.style.borderColor = '#e74c3c';
        } else {
            thumb.style.borderColor = 'transparent';
        }
    });
}

function callSeller() {
    alert(`Call ${currentAd.seller.name} at ${currentAd.seller.phone}`);
    window.location.href = `tel:${currentAd.seller.phone}`;
}

function messageSeller() {
    const message = `Hi, I'm interested in your ad: "${currentAd.title}" (ID: ${currentAd.id})`;
    alert('Message feature would open your default messaging app.');
    // In a real app, this would open WhatsApp or SMS
}

function reportAd() {
    const reason = prompt('Please describe why you\'re reporting this ad:');
    if (reason) {
        alert('Thank you for reporting this ad. Our team will review it shortly.');
        console.log(`Ad ${currentAd.id} reported for: ${reason}`);
    }
}

function closeModal() {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function displayRelatedAds() {
    const related = db.getAdsByCategory(currentAd.category)
        .filter(ad => ad.id !== currentAd.id)
        .slice(0, 6);

    const container = document.getElementById('relatedListings');
    if (!container) return;

    if (related.length === 0) {
        container.innerHTML = '<p>No related ads found</p>';
        return;
    }

    container.innerHTML = related.map(ad => `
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

// ==================== UTILITY FUNCTIONS ====================

function formatPrice(price) {
    return price.toLocaleString('en-LK');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-LK', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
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
