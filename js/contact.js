// ==================== CONTACT.JS - CONTACT PAGE ====================

document.addEventListener('DOMContentLoaded', function() {
    setupContactForm();
});

function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('contactName').value.trim(),
        email: document.getElementById('contactEmail').value.trim(),
        phone: document.getElementById('contactPhone').value.trim(),
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value.trim()
    };

    // Validate required fields
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showMessage('Please fill all required fields', 'error');
        return;
    }

    // Validate email
    if (!isValidEmail(formData.email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }

    // In a real app, this would send to a server
    console.log('Contact form submitted:', formData);

    // Store message in localStorage (for demo purposes)
    storeContactMessage(formData);

    // Show success message
    showMessage('Thank you for contacting us! We will respond soon.', 'success');

    // Reset form
    document.getElementById('contactForm').reset();

    // Redirect after delay
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

function storeContactMessage(data) {
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    messages.push({
        ...data,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('contactMessages', JSON.stringify(messages));
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showMessage(message, type) {
    const form = document.getElementById('contactForm');
    let messageElement = document.querySelector('.contact-message');

    if (!messageElement) {
        messageElement = document.createElement('div');
        messageElement.className = 'contact-message';
        form.parentElement.insertBefore(messageElement, form);
    }

    messageElement.className = `contact-message ${type}-message`;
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

    if (type === 'success') {
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }
}
