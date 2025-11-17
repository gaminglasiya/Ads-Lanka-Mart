// ==================== USER AUTHENTICATION SYSTEM ====================
// Simple login system to protect ads - only poster can edit/delete

class AuthSystem {
    constructor() {
        this.usersKey = 'adsLankaMart_users';
        this.currentUserKey = 'adsLankaMart_currentUser';
        this.initializeUsers();
    }

    // Create sample users if none exist
    initializeUsers() {
        if (!localStorage.getItem(this.usersKey)) {
            const sampleUsers = [
                {
                    userId: 'user_' + Date.now() + '_1',
                    phone: '+94 71 234 5678',
                    name: 'John Silva',
                    email: 'john@email.com',
                    password: this.hashPassword('john123'), // Demo only
                    createdAt: new Date().toISOString(),
                    status: 'active'
                }
            ];
            localStorage.setItem(this.usersKey, JSON.stringify(sampleUsers));
        }
    }

    // Simple hash function (NOT for production - for demo only)
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return 'hash_' + Math.abs(hash);
    }

    // Register new user
    registerUser(phone, name, email, password) {
        const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
        
        // Check if phone already exists
        if (users.some(u => u.phone === phone)) {
            return { success: false, error: 'Phone number already registered!' };
        }

        const newUser = {
            userId: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            phone: phone,
            name: name,
            email: email,
            password: this.hashPassword(password),
            createdAt: new Date().toISOString(),
            status: 'active'
        };

        users.push(newUser);
        localStorage.setItem(this.usersKey, JSON.stringify(users));

        return { success: true, userId: newUser.userId, message: 'Registration successful!' };
    }

    // Login user
    loginUser(phone, password) {
        const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
        const user = users.find(u => u.phone === phone);

        if (!user) {
            return { success: false, error: 'Phone number not found!' };
        }

        if (user.password !== this.hashPassword(password)) {
            return { success: false, error: 'Incorrect password!' };
        }

        // Store current user
        const userSession = {
            userId: user.userId,
            phone: user.phone,
            name: user.name,
            email: user.email,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem(this.currentUserKey, JSON.stringify(userSession));
        return { success: true, user: userSession, message: 'Login successful!' };
    }

    // Get current logged-in user
    getCurrentUser() {
        const userJson = localStorage.getItem(this.currentUserKey);
        return userJson ? JSON.parse(userJson) : null;
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    }

    // Logout user
    logoutUser() {
        localStorage.removeItem(this.currentUserKey);
        return { success: true, message: 'Logged out successfully!' };
    }

    // Change password
    changePassword(phone, oldPassword, newPassword) {
        const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
        const userIndex = users.findIndex(u => u.phone === phone);

        if (userIndex === -1) {
            return { success: false, error: 'User not found!' };
        }

        if (users[userIndex].password !== this.hashPassword(oldPassword)) {
            return { success: false, error: 'Old password is incorrect!' };
        }

        users[userIndex].password = this.hashPassword(newPassword);
        localStorage.setItem(this.usersKey, JSON.stringify(users));

        return { success: true, message: 'Password changed successfully!' };
    }

    // Verify if current user owns an ad
    isAdOwner(adId) {
        const currentUser = this.getCurrentUser();
        if (!currentUser) return false;

        const ad = db.getAdById(adId);
        if (!ad) return false;

        // Check if current user's phone matches ad seller's phone
        return ad.seller.phone === currentUser.phone;
    }

    // Get user by phone
    getUserByPhone(phone) {
        const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
        return users.find(u => u.phone === phone) || null;
    }

    // Get all ads for current user
    getCurrentUserAds() {
        const currentUser = this.getCurrentUser();
        if (!currentUser) return [];

        const allAds = db.getAllAds();
        return allAds.filter(ad => ad.seller.phone === currentUser.phone);
    }

    // Delete user account (delete all their ads too)
    deleteUserAccount(phone, password) {
        const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
        const userIndex = users.findIndex(u => u.phone === phone);

        if (userIndex === -1) {
            return { success: false, error: 'User not found!' };
        }

        if (users[userIndex].password !== this.hashPassword(password)) {
            return { success: false, error: 'Password incorrect!' };
        }

        const user = users[userIndex];
        
        // Delete all ads posted by this user
        const allAds = db.getAllAds();
        const userAds = allAds.filter(ad => ad.seller.phone === user.phone);
        userAds.forEach(ad => db.deleteAd(ad.id));

        // Delete user
        users.splice(userIndex, 1);
        localStorage.setItem(this.usersKey, JSON.stringify(users));

        // Logout if this is current user
        const currentUser = this.getCurrentUser();
        if (currentUser && currentUser.phone === phone) {
            this.logoutUser();
        }

        return { success: true, message: 'Account and all ads deleted!' };
    }

    // Get user profile
    getUserProfile(phone) {
        const user = this.getUserByPhone(phone);
        if (!user) return null;

        const userAds = db.getAllAds().filter(ad => ad.seller.phone === phone);
        const totalViews = userAds.reduce((sum, ad) => sum + (ad.views || 0), 0);

        return {
            userId: user.userId,
            name: user.name,
            phone: user.phone,
            email: user.email,
            createdAt: user.createdAt,
            totalAds: userAds.length,
            activeAds: userAds.filter(ad => ad.status === 'active').length,
            totalViews: totalViews,
            joinedDate: new Date(user.createdAt).toLocaleDateString()
        };
    }

    // Reset password (email verification - simplified for demo)
    resetPassword(phone, email, newPassword) {
        const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
        const user = users.find(u => u.phone === phone && u.email === email);

        if (!user) {
            return { success: false, error: 'Phone and email combination not found!' };
        }

        user.password = this.hashPassword(newPassword);
        localStorage.setItem(this.usersKey, JSON.stringify(users));

        return { success: true, message: 'Password reset successfully!' };
    }
}

// Initialize auth system
const auth = new AuthSystem();

// Helper function to require login
function requireLogin() {
    if (!auth.isLoggedIn()) {
        alert('⚠️ You must be logged in to do this!\n\nPlease login first.');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Helper function to verify ad ownership
function verifyAdOwnership(adId) {
    if (!auth.isLoggedIn()) {
        alert('⚠️ You must be logged in to edit/delete ads!');
        window.location.href = 'login.html';
        return false;
    }

    if (!auth.isAdOwner(adId)) {
        alert('❌ You can only edit/delete your own ads!');
        return false;
    }

    return true;
}

// Show current user info in navbar
function updateUserInfoInNavbar() {
    const currentUser = auth.getCurrentUser();
    const userInfoElement = document.getElementById('userInfo');

    if (!userInfoElement) return;

    if (currentUser) {
        userInfoElement.innerHTML = `
            <span class="user-name">👤 ${currentUser.name}</span>
            <button class="logout-btn" onclick="logoutAndRedirect()">Logout</button>
        `;
    } else {
        userInfoElement.innerHTML = `
            <a href="login.html" class="login-link">Login / Register</a>
        `;
    }
}

// Logout and redirect
function logoutAndRedirect() {
    const confirmed = confirm('Are you sure you want to logout?');
    if (confirmed) {
        auth.logoutUser();
        alert('✅ Logged out successfully!');
        window.location.href = 'index.html';
    }
}

// Initialize user info on page load
document.addEventListener('DOMContentLoaded', function() {
    updateUserInfoInNavbar();
});
