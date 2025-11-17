// ==================== MY-ADS.JS - MY ADS PAGE ====================

document.addEventListener('DOMContentLoaded', function() {
    // Require login to view My Ads
    if (!auth.isLoggedIn()) {
        alert('⚠️ You must be logged in to view your ads!');
        window.location.href = 'login.html';
        return;
    }

    const currentUser = auth.getCurrentUser();
    loadUserAds(currentUser.phone);
    setupTabSwitching();
});

function loadUserAds(userPhone) {
    if (!userPhone) {
        document.getElementById('noAds').style.display = 'block';
        return;
    }

    const userAds = db.getUserAds(userPhone);
    const activeAds = userAds.filter(ad => ad.status === 'active');
    const soldAds = userAds.filter(ad => ad.status === 'sold');
    const draftAds = userAds.filter(ad => ad.status === 'draft');

    displayAdsList('activeAdsList', activeAds);
    displayAdsList('soldAdsList', soldAds);
    displayAdsList('draftAdsList', draftAds);

    if (userAds.length === 0) {
        document.getElementById('noAds').style.display = 'block';
    } else {
        document.getElementById('noAds').style.display = 'none';
    }
}

function displayAdsList(containerId, ads) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (ads.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <p>No ads in this category</p>
            </div>
        `;
        return;
    }

    container.innerHTML = ads.map(ad => `
        <div class="ad-item">
            <div class="ad-item-image">
                <img src="${ad.images[0] || '📦'}" alt="${ad.title}" style="font-size: 60px;">
            </div>
            <div class="ad-item-details">
                <h3>${escapeHtml(ad.title)}</h3>
                <p><strong>Category:</strong> ${capitalizeText(ad.category)}</p>
                <p><strong>Location:</strong> ${capitalizeText(ad.location)}</p>
                <p><strong>Posted:</strong> ${formatDate(ad.posted)}</p>
                <p><strong>Views:</strong> ${ad.views}</p>
                <div class="ad-item-price">Rs ${formatPrice(ad.price)}</div>
            </div>
            <div class="ad-item-actions">
                <button class="ad-item-btn btn-edit" onclick="viewAd(${ad.id})">View</button>
                <button class="ad-item-btn btn-edit" onclick="editAd(${ad.id})">Edit</button>
                <button class="ad-item-btn btn-promote" onclick="markAsSold(${ad.id})">Mark Sold</button>
                <button class="ad-item-btn btn-delete" onclick="deleteAd(${ad.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function setupTabSwitching() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.textContent.trim().toLowerCase();
            switchTab(tabName.split(' ')[0]);
        });
    });
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
        tab.style.display = 'none';
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    const tabId = tabName + 'Tab';
    const tabElement = document.getElementById(tabId);
    if (tabElement) {
        tabElement.classList.add('active');
        tabElement.style.display = 'block';
    }

    // Add active class to clicked button
    event.target.classList.add('active');
}

function viewAd(adId) {
    window.location.href = `ad-detail.html?id=${adId}`;
}

function editAd(adId) {
    // Verify ownership before editing
    if (!verifyAdOwnership(adId)) {
        return;
    }
    
    alert('Edit feature coming soon!');
    // In a real app, this would open an edit form
}

function markAsSold(adId) {
    // Verify ownership before marking as sold
    if (!verifyAdOwnership(adId)) {
        return;
    }

    if (confirm('Mark this ad as sold?')) {
        db.updateAd(adId, { status: 'sold' });
        const currentUser = auth.getCurrentUser();
        loadUserAds(currentUser.phone);
        showMessage('Ad marked as sold!', 'success');
    }
}

function deleteAd(adId) {
    // Verify ownership before deleting
    if (!verifyAdOwnership(adId)) {
        return;
    }

    if (confirm('Are you sure you want to delete this ad?')) {
        db.deleteAd(adId);
        const currentUser = auth.getCurrentUser();
        loadUserAds(currentUser.phone);
        showMessage('✅ Ad deleted successfully!', 'success');
    }
}

function showMessage(message, type) {
    const container = document.querySelector('.my-ads-wrapper');
    let messageElement = document.querySelector('.message-box');

    if (!messageElement) {
        messageElement = document.createElement('div');
        messageElement.className = 'message-box';
        container.insertBefore(messageElement, container.firstChild);
    }

    messageElement.className = `message-box ${type}-message`;
    messageElement.textContent = message;
    messageElement.style.display = 'block';
    messageElement.style.padding = '15px';
    messageElement.style.borderRadius = '5px';
    messageElement.style.marginBottom = '20px';

    if (type === 'success') {
        messageElement.style.backgroundColor = '#d4edda';
        messageElement.style.color = '#155724';
    } else {
        messageElement.style.backgroundColor = '#f8d7da';
        messageElement.style.color = '#721c24';
    }

    setTimeout(() => {
        messageElement.style.display = 'none';
    }, 3000);
}

// ==================== UTILITY FUNCTIONS ====================

function formatPrice(price) {
    return price.toLocaleString('en-LK');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-LK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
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
