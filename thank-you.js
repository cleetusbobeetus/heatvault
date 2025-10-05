// Thank You Page JavaScript
let orderData = null;

// Initialize thank you page
document.addEventListener('DOMContentLoaded', function() {
    initializeThankYouPage();
    loadOrderData();
    setupEventListeners();
});

function initializeThankYouPage() {
    // Load cart count
    if (window.HeatVault) {
        window.HeatVault.updateCartCount();
    }
    
    // Set up mobile menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
}

function loadOrderData() {
    // Load order data from localStorage
    orderData = JSON.parse(localStorage.getItem('heatvault_order'));
    
    if (!orderData) {
        // Redirect to home if no order data
        window.location.href = 'index.html';
        return;
    }
    
    displayOrderData();
}

function displayOrderData() {
    if (!orderData) return;
    
    // Update order number
    const orderNumber = document.getElementById('order-number');
    if (orderNumber) {
        orderNumber.textContent = orderData.orderId;
    }
    
    // Update order date
    const orderDate = document.getElementById('order-date');
    if (orderDate) {
        const date = new Date(orderData.timestamp);
        orderDate.textContent = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    // Update shipping address (using placeholder for demo)
    const shippingAddress = document.getElementById('shipping-address');
    if (shippingAddress) {
        shippingAddress.textContent = '123 Main St, New York, NY 10001, United States';
    }
    
    // Display order items
    displayOrderItems();
    
    // Update order totals
    updateOrderTotals();
}

function displayOrderItems() {
    const orderItemsContainer = document.getElementById('order-items');
    if (!orderItemsContainer || !orderData.items) return;
    
    orderItemsContainer.innerHTML = orderData.items.map(item => `
        <div class="order-item">
            <img src="${item.image}" alt="${item.name}" class="order-item-image">
            <div class="order-item-info">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-details">Size: ${item.size} • Qty: ${item.quantity}</div>
            </div>
            <div class="order-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
        </div>
    `).join('');
}

function updateOrderTotals() {
    if (!orderData) return;
    
    const subtotal = orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    let total = subtotal + tax;
    
    // Apply promo discount if applicable
    let discount = 0;
    if (orderData.promo) {
        if (orderData.promo.type === 'percentage') {
            discount = subtotal * (orderData.promo.value / 100);
        } else {
            discount = orderData.promo.value;
        }
        total = Math.max(0, total - discount);
    }
    
    // Update DOM elements
    const subtotalElement = document.getElementById('order-subtotal');
    const taxElement = document.getElementById('order-tax');
    const totalElement = document.getElementById('order-total');
    const discountRow = document.getElementById('discount-row');
    const orderDiscount = document.getElementById('order-discount');
    
    if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    }
    
    if (taxElement) {
        taxElement.textContent = `$${tax.toFixed(2)}`;
    }
    
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
    
    // Show/hide discount row
    if (orderData.promo && discount > 0) {
        if (discountRow) {
            discountRow.style.display = 'flex';
        }
        if (orderDiscount) {
            orderDiscount.textContent = `-$${discount.toFixed(2)}`;
        }
    } else {
        if (discountRow) {
            discountRow.style.display = 'none';
        }
    }
}

function setupEventListeners() {
    // Add any additional event listeners here
    // For example, tracking analytics, social sharing, etc.
    
    // Track successful order completion
    if (typeof gtag !== 'undefined') {
        gtag('event', 'purchase', {
            transaction_id: orderData?.orderId,
            value: orderData?.total,
            currency: 'USD',
            items: orderData?.items?.map(item => ({
                item_id: item.id,
                item_name: item.name,
                item_brand: item.brand,
                quantity: item.quantity,
                price: item.price
            }))
        });
    }
}

// Add some interactive elements
function shareOrder() {
    if (navigator.share) {
        navigator.share({
            title: 'Just ordered from HeatVault!',
            text: `Check out my new sneakers from HeatVault - Order #${orderData?.orderId}`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareText = `Just ordered from HeatVault! Check out my new sneakers - Order #${orderData?.orderId}`;
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Share text copied to clipboard!');
        });
    }
}

// Add to home screen prompt (PWA functionality)
function addToHomeScreen() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').then(() => {
            console.log('Service Worker registered');
        });
    }
}

// Initialize PWA features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
