// Checkout Page JavaScript
let checkoutCart = [];
let appliedPromo = null;

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    initializeCheckoutPage();
    loadCheckoutData();
    setupEventListeners();
});

function initializeCheckoutPage() {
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

function loadCheckoutData() {
    // Load cart from localStorage
    checkoutCart = JSON.parse(localStorage.getItem('heatvault_checkout_cart')) || [];
    appliedPromo = JSON.parse(localStorage.getItem('heatvault_applied_promo')) || null;
    
    if (checkoutCart.length === 0) {
        // Redirect to cart if no items
        window.location.href = 'cart.html';
        return;
    }
    
    renderOrderItems();
    updateOrderTotals();
    setupFormValidation();
}

function renderOrderItems() {
    const orderItemsContainer = document.getElementById('order-items');
    if (!orderItemsContainer) return;
    
    orderItemsContainer.innerHTML = checkoutCart.map(item => `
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
    const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    let total = subtotal + tax;
    
    // Apply promo discount if applicable
    let discount = 0;
    if (appliedPromo) {
        if (appliedPromo.type === 'percentage') {
            discount = subtotal * (appliedPromo.value / 100);
        } else {
            discount = appliedPromo.value;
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
    if (appliedPromo && discount > 0) {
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
    // Form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleFormSubmission);
    }
    
    // Same as shipping checkbox
    const sameAsShipping = document.getElementById('same-as-shipping');
    if (sameAsShipping) {
        sameAsShipping.addEventListener('change', toggleBillingAddress);
    }
    
    // Card number formatting
    const cardNumber = document.getElementById('card-number');
    if (cardNumber) {
        cardNumber.addEventListener('input', formatCardNumber);
    }
    
    // Expiry date formatting
    const expiry = document.getElementById('expiry');
    if (expiry) {
        expiry.addEventListener('input', formatExpiryDate);
    }
    
    // CVV formatting
    const cvv = document.getElementById('cvv');
    if (cvv) {
        cvv.addEventListener('input', formatCVV);
    }
}

function setupFormValidation() {
    const form = document.getElementById('checkout-form');
    const inputs = form.querySelectorAll('input[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldName = field.name;
    
    clearFieldError(e);
    
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
            
        case 'phone':
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
            break;
            
        case 'cardNumber':
            const cardRegex = /^[0-9\s]{13,19}$/;
            if (!cardRegex.test(value) || !isValidCardNumber(value.replace(/\s/g, ''))) {
                isValid = false;
                errorMessage = 'Please enter a valid card number';
            }
            break;
            
        case 'expiry':
            const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
            if (!expiryRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter expiry date in MM/YY format';
            }
            break;
            
        case 'cvv':
            const cvvRegex = /^\d{3,4}$/;
            if (!cvvRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid CVV';
            }
            break;
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        showFieldSuccess(field);
    }
    
    return isValid;
}

function clearFieldError(e) {
    const field = e.target;
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        formGroup.classList.remove('error', 'success');
        const errorMsg = formGroup.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    }
}

function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        formGroup.classList.add('error');
        formGroup.classList.remove('success');
        
        // Remove existing error message
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.textContent = message;
        formGroup.appendChild(errorMsg);
    }
}

function showFieldSuccess(field) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        formGroup.classList.add('success');
        formGroup.classList.remove('error');
    }
}

function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
    e.target.value = formattedValue;
}

function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

function formatCVV(e) {
    let value = e.target.value.replace(/\D/g, '');
    e.target.value = value;
}

function isValidCardNumber(cardNumber) {
    // Luhn algorithm
    let sum = 0;
    let isEven = false;
    
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i));
        
        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }
        
        sum += digit;
        isEven = !isEven;
    }
    
    return sum % 10 === 0;
}

function toggleBillingAddress(e) {
    const billingAddress = document.getElementById('billing-address');
    if (billingAddress) {
        billingAddress.style.display = e.target.checked ? 'none' : 'block';
    }
}

function handleFormSubmission(e) {
    e.preventDefault();
    
    // Validate all fields
    const form = e.target;
    const inputs = form.querySelectorAll('input[required], select[required]');
    let isFormValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        alert('Please fix the errors in the form before submitting.');
        return;
    }
    
    // Show loading state
    const submitBtn = document.querySelector('.checkout-submit');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        processPayment();
    }, 2000);
}

function processPayment() {
    // Simulate payment processing
    const paymentData = {
        amount: calculateTotal(),
        currency: 'USD',
        timestamp: new Date().toISOString(),
        orderId: generateOrderId()
    };
    
    // Simulate payment success
    const paymentSuccess = Math.random() > 0.1; // 90% success rate
    
    if (paymentSuccess) {
        // Save order data
        const orderData = {
            orderId: paymentData.orderId,
            items: checkoutCart,
            total: paymentData.amount,
            timestamp: paymentData.timestamp,
            promo: appliedPromo
        };
        
        localStorage.setItem('heatvault_order', JSON.stringify(orderData));
        
        // Clear cart
        localStorage.removeItem('heatvault_cart');
        localStorage.removeItem('heatvault_checkout_cart');
        localStorage.removeItem('heatvault_applied_promo');
        
        // Redirect to thank you page
        window.location.href = 'thank-you.html';
    } else {
        // Payment failed
        alert('Payment failed. Please try again or use a different payment method.');
        
        // Reset button
        const submitBtn = document.querySelector('.checkout-submit');
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
}

function calculateTotal() {
    const subtotal = checkoutCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    let total = subtotal + tax;
    
    if (appliedPromo) {
        if (appliedPromo.type === 'percentage') {
            total -= subtotal * (appliedPromo.value / 100);
        } else {
            total -= appliedPromo.value;
        }
    }
    
    return Math.max(0, total);
}

function generateOrderId() {
    return 'HV' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}
