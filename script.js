// Product Data
const products = [
    {
        id: 1,
        name: "Air Jordan 1 Retro High OG Chicago",
        brand: "Jordan",
        price: 2500,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
        sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
        stock: 5,
        description: "The iconic Chicago colorway that started it all. This 1985 original is the holy grail of sneakers.",
        authenticity: "100% Authentic - Verified by our expert team",
        shipping: "Free worldwide shipping. 2-5 business days."
    },
    {
        id: 2,
        name: "Yeezy Boost 350 V2 Zebra",
        brand: "Adidas",
        price: 1200,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
        sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
        stock: 8,
        description: "Kanye West's most sought-after Yeezy colorway with the iconic zebra stripe pattern.",
        authenticity: "100% Authentic - Verified by our expert team",
        shipping: "Free worldwide shipping. 2-5 business days."
    },
    {
        id: 3,
        name: "Nike Dunk Low Panda",
        brand: "Nike",
        price: 180,
        image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop",
        sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
        stock: 15,
        description: "The classic black and white colorway that's become a streetwear staple.",
        authenticity: "100% Authentic - Verified by our expert team",
        shipping: "Free worldwide shipping. 2-5 business days."
    },
    {
        id: 4,
        name: "Off-White x Nike Air Presto",
        brand: "Nike",
        price: 800,
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
        sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
        stock: 3,
        description: "Virgil Abloh's deconstructed take on the classic Air Presto with signature Off-White details.",
        authenticity: "100% Authentic - Verified by our expert team",
        shipping: "Free worldwide shipping. 2-5 business days."
    },
    {
        id: 5,
        name: "Travis Scott x Air Jordan 1 Low",
        brand: "Jordan",
        price: 1500,
        image: "https://images.unsplash.com/photo-1556906781-9a412dcb45ce?w=400&h=400&fit=crop",
        sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
        stock: 2,
        description: "The Cactus Jack collaboration featuring reverse swoosh and premium materials.",
        authenticity: "100% Authentic - Verified by our expert team",
        shipping: "Free worldwide shipping. 2-5 business days."
    },
    {
        id: 6,
        name: "Nike SB Dunk Low Travis Scott",
        brand: "Nike",
        price: 2200,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
        sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
        stock: 1,
        description: "The highly coveted Travis Scott SB Dunk with paisley print and special packaging.",
        authenticity: "100% Authentic - Verified by our expert team",
        shipping: "Free worldwide shipping. 2-5 business days."
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('heatvault_cart')) || [];

// DOM Elements
const cartCount = document.querySelector('.cart-count');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    loadFeaturedProducts();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Cart Functions
function addToCart(productId, size = '10') {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.image,
            size: size,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showAddToCartAnimation();
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
    updateCartCount();
}

function updateCartQuantity(productId, size, newQuantity) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId, size);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartCount();
        }
    }
}

function saveCart() {
    localStorage.setItem('heatvault_cart', JSON.stringify(cart));
}

function updateCartCount() {
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Product Functions
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    
    const featuredProducts = products.slice(0, 4);
    
    featuredContainer.innerHTML = featuredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function showAddToCartAnimation() {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #ff4500, #ff6b35);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(255, 69, 0, 0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = 'Added to Cart!';
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Newsletter
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate newsletter signup
    alert('Thanks for subscribing! You\'ll be the first to know about new drops.');
    e.target.reset();
}

// Utility Functions
function formatPrice(price) {
    return `$${price.toLocaleString()}`;
}

function getProductById(id) {
    return products.find(product => product.id === id);
}

// Export functions for use in other pages
window.HeatVault = {
    products,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal,
    formatPrice,
    getProductById,
    updateCartCount
};
