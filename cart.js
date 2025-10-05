// Cart Page JavaScript
let cart = [];
let appliedPromoCode = null;

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    initializeCartPage();
    loadCart();
    setupEventListeners();
});

function initializeCartPage() {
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

function loadCart() {
    // Get cart from localStorage
    cart = JSON.parse(localStorage.getItem('heatvault_cart')) || [];
    
    if (cart.length === 0) {
        showEmptyCart();
    } else {
        renderCartItems();
        updateCartSummary();
        loadRecommendedProducts();
    }
}

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        return;
    }
    
    cartItemsContainer.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';
    
    cartItemsContainer.innerHTML = cart.map((item, index) => createCartItemHTML(item, index)).join('');
}

function createCartItemHTML(item, index) {
    return `
        <div class="cart-item" data-index="${index}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-brand">${item.brand}</div>
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-size">Size: ${item.size}</div>
                <div class="cart-item-price">$${item.price.toLocaleString()}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="10" onchange="setQuantity(${index}, this.value)">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, ${item.quantity + 1})" ${item.quantity >= 10 ? 'disabled' : ''}>+</button>
                </div>
                <button class="remove-item" onclick="removeItem(${index})">Remove</button>
            </div>
        </div>
    `;
}

function updateQuantity(index, newQuantity) {
    if (newQuantity < 1) {
        removeItem(index);
        return;
    }
    
    if (newQuantity > 10) {
        newQuantity = 10;
    }
    
    cart[index].quantity = newQuantity;
    saveCart();
    renderCartItems();
    updateCartSummary();
    updateCartCount();
}

function setQuantity(index, newQuantity) {
    const quantity = parseInt(newQuantity);
    if (isNaN(quantity) || quantity < 1) {
        updateQuantity(index, 1);
    } else {
        updateQuantity(index, quantity);
    }
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCartItems();
    updateCartSummary();
    updateCartCount();
    
    if (cart.length === 0) {
        showEmptyCart();
    }
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        renderCartItems();
        updateCartSummary();
        updateCartCount();
        showEmptyCart();
    }
}

function showEmptyCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const recommendedProducts = document.getElementById('recommended-products');
    
    if (cartItemsContainer) cartItemsContainer.style.display = 'none';
    if (emptyCart) emptyCart.style.display = 'block';
    if (recommendedProducts) recommendedProducts.style.display = 'none';
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;
    
    // Apply promo code discount if applicable
    let discount = 0;
    if (appliedPromoCode) {
        if (appliedPromoCode.type === 'percentage') {
            discount = subtotal * (appliedPromoCode.value / 100);
        } else {
            discount = appliedPromoCode.value;
        }
        total = Math.max(0, total - discount);
    }
    
    // Update DOM elements
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    }
    
    if (taxElement) {
        taxElement.textContent = `$${tax.toFixed(2)}`;
    }
    
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
    
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
        checkoutBtn.textContent = cart.length === 0 ? 'Cart is Empty' : 'Proceed to Checkout';
    }
    
    // Show discount if applied
    if (appliedPromoCode && discount > 0) {
        showDiscountRow(discount);
    } else {
        hideDiscountRow();
    }
}

function showDiscountRow(discount) {
    let discountRow = document.getElementById('discount-row');
    if (!discountRow) {
        discountRow = document.createElement('div');
        discountRow.id = 'discount-row';
        discountRow.className = 'summary-row';
        discountRow.innerHTML = `
            <span>Discount (${appliedPromoCode.code})</span>
            <span style="color: #44ff44;">-$${discount.toFixed(2)}</span>
        `;
        
        const totalRow = document.querySelector('.summary-row.total');
        if (totalRow) {
            totalRow.parentNode.insertBefore(discountRow, totalRow);
        }
    } else {
        discountRow.innerHTML = `
            <span>Discount (${appliedPromoCode.code})</span>
            <span style="color: #44ff44;">-$${discount.toFixed(2)}</span>
        `;
    }
}

function hideDiscountRow() {
    const discountRow = document.getElementById('discount-row');
    if (discountRow) {
        discountRow.remove();
    }
}

function updateCartCount() {
    if (window.HeatVault) {
        window.HeatVault.updateCartCount();
    }
}

function saveCart() {
    localStorage.setItem('heatvault_cart', JSON.stringify(cart));
}

function setupEventListeners() {
    // Promo code input
    const promoInput = document.getElementById('promo-code');
    if (promoInput) {
        promoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                applyPromoCode();
            }
        });
    }
}

function applyPromoCode() {
    const promoInput = document.getElementById('promo-code');
    const feedback = document.getElementById('promo-feedback');
    
    if (!promoInput || !feedback) return;
    
    const code = promoInput.value.trim().toUpperCase();
    
    if (!code) {
        showPromoFeedback('Please enter a promo code', 'error');
        return;
    }
    
    // Simulate promo code validation
    const validPromoCodes = {
        'WELCOME10': { type: 'percentage', value: 10, code: 'WELCOME10' },
        'SAVE20': { type: 'percentage', value: 20, code: 'SAVE20' },
        'FIRST50': { type: 'fixed', value: 50, code: 'FIRST50' }
    };
    
    if (validPromoCodes[code]) {
        appliedPromoCode = validPromoCodes[code];
        showPromoFeedback(`Promo code "${code}" applied successfully!`, 'success');
        updateCartSummary();
        promoInput.value = '';
    } else {
        showPromoFeedback('Invalid promo code', 'error');
    }
}

function showPromoFeedback(message, type) {
    const feedback = document.getElementById('promo-feedback');
    if (feedback) {
        feedback.textContent = message;
        feedback.className = `promo-feedback ${type}`;
        
        setTimeout(() => {
            feedback.className = 'promo-feedback';
        }, 3000);
    }
}

function loadRecommendedProducts() {
    const recommendedContainer = document.getElementById('recommended-grid');
    const recommendedSection = document.getElementById('recommended-products');
    
    if (!recommendedContainer || !recommendedSection) return;
    
    // Get products not in cart
    const cartProductIds = cart.map(item => item.id);
    const availableProducts = products.filter(product => !cartProductIds.includes(product.id));
    
    if (availableProducts.length === 0) {
        recommendedSection.style.display = 'none';
        return;
    }
    
    // Show random 4 products
    const shuffled = availableProducts.sort(() => 0.5 - Math.random());
    const recommendedProducts = shuffled.slice(0, 4);
    
    recommendedContainer.innerHTML = recommendedProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    <a href="product.html?id=${product.id}" class="quick-view">Quick View</a>
                </div>
            </div>
        </div>
    `).join('');
    
    recommendedSection.style.display = 'block';
}

function addToCart(productId) {
    if (window.HeatVault) {
        window.HeatVault.addToCart(productId);
        // Reload cart to show updated items
        loadCart();
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    // Save cart state for checkout
    localStorage.setItem('heatvault_checkout_cart', JSON.stringify(cart));
    localStorage.setItem('heatvault_applied_promo', JSON.stringify(appliedPromoCode));
    
    // Redirect to checkout
    window.location.href = 'checkout.html';
}
