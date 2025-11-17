// ==================== POST-AD.JS - POST AD PAGE ====================

document.addEventListener('DOMContentLoaded', function() {
    // Require login to post ads
    if (!auth.isLoggedIn()) {
        alert('⚠️ You must be logged in to post ads!');
        window.location.href = 'login.html';
        return;
    }
    
    setupImagePreview();
    setupForm();
});

function setupForm() {
    const form = document.getElementById('adForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        email: document.getElementById('email').value.trim(),
        location: document.getElementById('location').value,
        category: document.getElementById('category').value,
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        price: parseFloat(document.getElementById('price').value),
        condition: document.getElementById('condition').value,
        images: getImagesFromPreview()
    };

    // Validate required fields
    if (!validateFormData(formData)) {
        showMessage('Please fill all required fields', 'error');
        return;
    }

    // Create ad object
    const newAd = {
        title: formData.title,
        description: formData.description,
        price: formData.price,
        category: formData.category,
        condition: formData.condition,
        location: formData.location,
        images: formData.images,
        seller: {
            name: formData.name,
            phone: formData.phone,
            email: formData.email
        }
    };

    // Save to database
    const savedAd = db.addAd(newAd);

    // Store user's phone for tracking
    localStorage.setItem('currentUserPhone', formData.phone);

    // Auto-sync to Firebase cloud database
    if (typeof firebaseSync !== 'undefined') {
        autoSyncToCloud(savedAd);
    }

    // Show success message
    showMessage('✅ Your ad posted! 🌍 Visible to everyone instantly!', 'success');

    // Redirect after delay
    setTimeout(() => {
        window.location.href = `ad-detail.html?id=${savedAd.id}`;
    }, 1500);
}

function validateFormData(data) {
    return (
        data.name &&
        data.phone &&
        data.location &&
        data.category &&
        data.title &&
        data.description &&
        data.price !== undefined &&
        data.condition
    );
}

function showMessage(message, type) {
    const form = document.getElementById('adForm');
    let messageElement = document.querySelector('.form-message');

    if (!messageElement) {
        messageElement = document.createElement('div');
        messageElement.className = 'form-message';
        form.parentElement.insertBefore(messageElement, form);
    }

    messageElement.className = `form-message ${type}-message`;
    messageElement.textContent = message;
    messageElement.style.display = 'block';

    if (type === 'success') {
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }
}

function setupImagePreview() {
    const imageInput = document.getElementById('images');
    if (!imageInput) return;

    imageInput.addEventListener('change', function() {
        const preview = document.getElementById('imagePreview');
        preview.innerHTML = '';

        const files = Array.from(this.files).slice(0, 5); // Limit to 5 images

        if (files.length === 0) {
            preview.innerHTML = '<p style="color: #999; font-size: 13px;">No images selected. Click to choose photos (up to 5)</p>';
            return;
        }

        files.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const div = document.createElement('div');
                div.className = 'preview-item';
                div.style.position = 'relative';
                div.style.display = 'inline-block';
                div.style.marginRight = '10px';
                div.style.marginBottom = '10px';

                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'preview-image';
                img.style.width = '100px';
                img.style.height = '100px';
                img.style.objectFit = 'cover';
                img.style.borderRadius = '5px';
                img.style.border = '2px solid #ddd';
                img.style.display = 'block';

                const removeBtn = document.createElement('button');
                removeBtn.type = 'button';
                removeBtn.textContent = '×';
                removeBtn.style.position = 'absolute';
                removeBtn.style.top = '-8px';
                removeBtn.style.right = '-8px';
                removeBtn.style.backgroundColor = '#e74c3c';
                removeBtn.style.color = 'white';
                removeBtn.style.border = 'none';
                removeBtn.style.width = '28px';
                removeBtn.style.height = '28px';
                removeBtn.style.borderRadius = '50%';
                removeBtn.style.cursor = 'pointer';
                removeBtn.style.fontSize = '20px';
                removeBtn.style.lineHeight = '1';
                removeBtn.style.fontWeight = 'bold';
                removeBtn.style.padding = '0';

                removeBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    div.remove();
                    updateFileInput();
                });

                div.appendChild(img);
                div.appendChild(removeBtn);
                preview.appendChild(div);
            };
            reader.readAsDataURL(file);
        });

        // Show count
        const countDiv = document.createElement('div');
        countDiv.style.marginTop = '10px';
        countDiv.style.fontSize = '12px';
        countDiv.style.color = '#666';
        countDiv.textContent = `${files.length} image(s) selected (max 5)`;
        preview.appendChild(countDiv);
    });
}

function getImagesFromPreview() {
    const preview = document.getElementById('imagePreview');
    const images = [];

    if (!preview) return ['📦']; // Default emoji if no preview

    // Get all img elements from preview
    preview.querySelectorAll('img').forEach(img => {
        // Store the base64 data URL directly
        if (img.src && img.src.startsWith('data:')) {
            images.push(img.src);
        }
    });

    // Return images or default emoji if none
    return images.length > 0 ? images : ['📦'];
}

function updateFileInput() {
    // Update the actual file input if needed
    // This is a simplified version
}

// ==================== UTILITY FUNCTIONS ====================

function formatPrice(price) {
    return price.toLocaleString('en-LK');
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
