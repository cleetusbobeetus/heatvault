// Product Detail Page JavaScript
let currentProduct = null;
let selectedSize = '';

// Initialize product page
document.addEventListener('DOMContentLoaded', function() {
    initializeProductPage();
    loadProduct();
    setupEventListeners();
});

function initializeProductPage() {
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

function loadProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        showError('Product not found');
        return;
    }
    
    const product = window.HeatVault ? window.HeatVault.getProductById(parseInt(productId)) : null;
    
    if (!product) {
        showError('Product not found');
        return;
    }
    
    currentProduct = product;
    displayProduct(product);
    loadRelatedProducts(product);
    updatePageMeta(product);
}

function displayProduct(product) {
    // Update breadcrumb
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    if (breadcrumbProduct) {
        breadcrumbProduct.textContent = product.name;
    }
    
    // Update main image
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = product.image;
        mainImage.alt = product.name;
    }
    
    // Update product info
    const productBrand = document.getElementById('product-brand');
    const productName = document.getElementById('product-name');
    const productPrice = document.getElementById('product-price');
    
    if (productBrand) productBrand.textContent = product.brand;
    if (productName) productName.textContent = product.name;
    if (productPrice) productPrice.textContent = `$${product.price.toLocaleString()}`;
    
    // Update sizes
    updateSizeOptions(product.sizes);
    
    // Update stock status
    updateStockStatus(product.stock);
    
    // Update thumbnails (using same image for now)
    updateThumbnails([product.image]);
    
    // Update tab content
    updateTabContent(product);
    
    // Update schema markup
    updateSchemaMarkup(product);
}

function updateSizeOptions(sizes) {
    const sizeSelect = document.getElementById('size-select');
    if (!sizeSelect) return;
    
    sizeSelect.innerHTML = '<option value="">Select Size</option>';
    sizes.forEach(size => {
        const option = document.createElement('option');
        option.value = size;
        option.textContent = size;
        sizeSelect.appendChild(option);
    });
}

function updateStockStatus(stock) {
    const stockStatus = document.getElementById('stock-status');
    if (!stockStatus) return;
    
    const indicator = stockStatus.querySelector('.stock-indicator');
    const text = stockStatus.querySelector('.stock-text');
    
    if (stock === 0) {
        indicator.className = 'stock-indicator';
        text.textContent = 'Out of Stock';
    } else if (stock <= 3) {
        indicator.className = 'stock-indicator low-stock';
        text.textContent = `Only ${stock} left in stock`;
    } else {
        indicator.className = 'stock-indicator in-stock';
        text.textContent = 'In Stock';
    }
}

function updateThumbnails(images) {
    const thumbnailContainer = document.getElementById('thumbnail-images');
    if (!thumbnailContainer) return;
    
    thumbnailContainer.innerHTML = images.map((image, index) => `
        <img src="${image}" alt="Thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${image}')">
    `).join('');
}

function changeMainImage(imageSrc) {
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = imageSrc;
    }
    
    // Update active thumbnail
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach(thumb => {
        thumb.classList.toggle('active', thumb.src === imageSrc);
    });
}

function updateTabContent(product) {
    const descriptionText = document.getElementById('product-description-text');
    const authenticityDetails = document.getElementById('authenticity-details');
    const shippingDetails = document.getElementById('shipping-details');
    
    if (descriptionText) {
        descriptionText.textContent = product.description;
    }
    
    if (authenticityDetails) {
        authenticityDetails.textContent = product.authenticity;
    }
    
    if (shippingDetails) {
        shippingDetails.textContent = product.shipping;
    }
}

function updatePageMeta(product) {
    // Update page title
    document.title = `${product.name} - HeatVault | Authentic Sneaker Drops & Resale Marketplace`;
    
    // Update meta description
    const metaDescription = document.getElementById('product-description');
    if (metaDescription) {
        metaDescription.content = `Shop ${product.name} at HeatVault. ${product.description}`;
    }
}

function updateSchemaMarkup(product) {
    const schemaScript = document.getElementById('product-schema');
    if (schemaScript) {
        const schema = {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "image": product.image,
            "brand": {
                "@type": "Brand",
                "name": product.brand
            },
            "offers": {
                "@type": "Offer",
                "price": product.price,
                "priceCurrency": "USD",
                "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            }
        };
        
        schemaScript.textContent = JSON.stringify(schema);
    }
}

function loadRelatedProducts(currentProduct) {
    const relatedContainer = document.getElementById('related-products');
    if (!relatedContainer) return;
    
    // Get related products (same brand, excluding current product)
    const relatedProducts = products.filter(p => 
        p.brand === currentProduct.brand && p.id !== currentProduct.id
    ).slice(0, 4);
    
    if (relatedProducts.length === 0) {
        relatedContainer.innerHTML = '<p style="text-align: center; color: #cccccc;">No related products found.</p>';
        return;
    }
    
    relatedContainer.innerHTML = relatedProducts.map(product => `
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
}

function setupEventListeners() {
    // Size selection
    const sizeSelect = document.getElementById('size-select');
    if (sizeSelect) {
        sizeSelect.addEventListener('change', handleSizeSelection);
    }
    
    // Add to cart button
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', handleAddToCart);
    }
    
    // Tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabId = e.target.dataset.tab;
            switchTab(tabId);
        });
    });
    
    // Main image zoom
    const mainImage = document.getElementById('main-image');
    const zoomOverlay = document.getElementById('zoom-overlay');
    
    if (mainImage && zoomOverlay) {
        mainImage.addEventListener('click', () => {
            const zoomedImage = document.getElementById('zoomed-image');
            if (zoomedImage) {
                zoomedImage.src = mainImage.src;
                zoomOverlay.classList.add('active');
            }
        });
        
        zoomOverlay.addEventListener('click', () => {
            zoomOverlay.classList.remove('active');
        });
    }
}

function handleSizeSelection(e) {
    selectedSize = e.target.value;
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    
    if (selectedSize) {
        addToCartBtn.disabled = false;
        addToCartBtn.textContent = 'Add to Cart';
    } else {
        addToCartBtn.disabled = true;
        addToCartBtn.textContent = 'Select Size';
    }
}

function handleAddToCart() {
    if (!currentProduct || !selectedSize) {
        showCartFeedback('Please select a size', 'error');
        return;
    }
    
    if (currentProduct.stock === 0) {
        showCartFeedback('This product is out of stock', 'error');
        return;
    }
    
    if (window.HeatVault) {
        window.HeatVault.addToCart(currentProduct.id, selectedSize);
        showCartFeedback('Added to cart successfully!', 'success');
        
        // Reset size selection
        const sizeSelect = document.getElementById('size-select');
        if (sizeSelect) {
            sizeSelect.value = '';
            selectedSize = '';
        }
        
        const addToCartBtn = document.getElementById('add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.disabled = true;
            addToCartBtn.textContent = 'Select Size';
        }
    }
}

function showCartFeedback(message, type) {
    const feedback = document.getElementById('cart-feedback');
    if (feedback) {
        feedback.textContent = message;
        feedback.className = `cart-feedback ${type}`;
        
        // Hide feedback after 3 seconds
        setTimeout(() => {
            feedback.className = 'cart-feedback';
        }, 3000);
    }
}

function switchTab(tabId) {
    // Update tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    
    // Update tab panels
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === tabId);
    });
}

function showSizeChart() {
    const modal = document.getElementById('size-chart-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeSizeChart() {
    const modal = document.getElementById('size-chart-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function showError(message) {
    const container = document.querySelector('.product-container');
    if (container) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>Product Not Found</h3>
                <p>${message}</p>
                <a href="shop.html" class="btn btn-primary">Back to Shop</a>
            </div>
        `;
    }
}

// Add to cart function for related products
function addToCart(productId) {
    if (window.HeatVault) {
        window.HeatVault.addToCart(productId);
    }
}
