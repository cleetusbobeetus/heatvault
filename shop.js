// Shop Page JavaScript
let filteredProducts = [];
let currentView = 'grid';
let currentPage = 1;
const productsPerPage = 12;

// Initialize shop page
document.addEventListener('DOMContentLoaded', function() {
    initializeShop();
    setupEventListeners();
    loadProducts();
    applyURLFilters();
});

function initializeShop() {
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

function setupEventListeners() {
    // Filter event listeners
    const brandFilter = document.getElementById('brand-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    if (brandFilter) {
        brandFilter.addEventListener('change', applyFilters);
    }
    if (priceFilter) {
        priceFilter.addEventListener('change', applyFilters);
    }
    if (sortFilter) {
        sortFilter.addEventListener('change', applyFilters);
    }
    
    // View toggle
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const view = e.target.dataset.view;
            setView(view);
        });
    });
    
    // Load more button
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }
}

function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    // Show loading state
    productsGrid.innerHTML = '<div class="loading"><div class="loading-spinner"></div></div>';
    
    // Simulate loading delay
    setTimeout(() => {
        filteredProducts = [...products];
        renderProducts();
    }, 500);
}

function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    const productsCount = document.getElementById('products-count');
    
    if (!productsGrid) return;
    
    // Update count
    if (productsCount) {
        productsCount.textContent = `${filteredProducts.length} Products`;
    }
    
    // Clear grid
    productsGrid.innerHTML = '';
    
    // Show empty state if no products
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state">
                <h3>No Products Found</h3>
                <p>Try adjusting your filters to see more results.</p>
                <button class="btn btn-primary" onclick="clearFilters()">Clear Filters</button>
            </div>
        `;
        return;
    }
    
    // Render products
    const productsToShow = filteredProducts.slice(0, currentPage * productsPerPage);
    
    productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    
    // Update load more button
    const loadMoreBtn = document.getElementById('load-more');
    if (loadMoreBtn) {
        if (productsToShow.length >= filteredProducts.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }
}

function createProductCard(product) {
    const stockStatus = getStockStatus(product.stock);
    const stockClass = stockStatus === 'Out of Stock' ? 'out-of-stock' : 
                      stockStatus === 'Low Stock' ? 'low-stock' : '';
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <div class="product-stock ${stockClass}">${stockStatus}</div>
                <div class="product-actions">
                    <button class="add-to-cart" 
                            onclick="addToCart(${product.id})"
                            ${product.stock === 0 ? 'disabled' : ''}>
                        ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                    <a href="product.html?id=${product.id}" class="quick-view">Quick View</a>
                </div>
            </div>
        </div>
    `;
}

function getStockStatus(stock) {
    if (stock === 0) return 'Out of Stock';
    if (stock <= 3) return 'Low Stock';
    return 'In Stock';
}

function applyFilters() {
    const brandFilter = document.getElementById('brand-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    let filtered = [...products];
    
    // Brand filter
    if (brandFilter && brandFilter.value) {
        filtered = filtered.filter(product => 
            product.brand.toLowerCase() === brandFilter.value.toLowerCase()
        );
    }
    
    // Price filter
    if (priceFilter && priceFilter.value) {
        const priceRange = priceFilter.value;
        filtered = filtered.filter(product => {
            switch (priceRange) {
                case '0-200':
                    return product.price < 200;
                case '200-500':
                    return product.price >= 200 && product.price < 500;
                case '500-1000':
                    return product.price >= 500 && product.price < 1000;
                case '1000+':
                    return product.price >= 1000;
                default:
                    return true;
            }
        });
    }
    
    // Sort
    if (sortFilter && sortFilter.value) {
        switch (sortFilter.value) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                // Keep original order for 'featured'
                break;
        }
    }
    
    filteredProducts = filtered;
    currentPage = 1;
    renderProducts();
    updateURL();
}

function setView(view) {
    currentView = view;
    const productsGrid = document.getElementById('products-grid');
    const viewButtons = document.querySelectorAll('.view-btn');
    
    // Update active button
    viewButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    
    // Update grid class
    if (productsGrid) {
        productsGrid.classList.toggle('list-view', view === 'list');
    }
}

function clearFilters() {
    const brandFilter = document.getElementById('brand-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    if (brandFilter) brandFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    if (sortFilter) sortFilter.value = 'featured';
    
    filteredProducts = [...products];
    currentPage = 1;
    renderProducts();
    updateURL();
}

function loadMoreProducts() {
    currentPage++;
    renderProducts();
}

function applyURLFilters() {
    const urlParams = new URLSearchParams(window.location.search);
    const brand = urlParams.get('brand');
    const price = urlParams.get('price');
    const sort = urlParams.get('sort');
    
    if (brand) {
        const brandFilter = document.getElementById('brand-filter');
        if (brandFilter) {
            brandFilter.value = brand;
        }
    }
    
    if (price) {
        const priceFilter = document.getElementById('price-filter');
        if (priceFilter) {
            priceFilter.value = price;
        }
    }
    
    if (sort) {
        const sortFilter = document.getElementById('sort-filter');
        if (sortFilter) {
            sortFilter.value = sort;
        }
    }
    
    // Apply filters if any URL parameters exist
    if (brand || price || sort) {
        applyFilters();
    }
}

function updateURL() {
    const brandFilter = document.getElementById('brand-filter');
    const priceFilter = document.getElementById('price-filter');
    const sortFilter = document.getElementById('sort-filter');
    
    const params = new URLSearchParams();
    
    if (brandFilter && brandFilter.value) {
        params.set('brand', brandFilter.value);
    }
    if (priceFilter && priceFilter.value) {
        params.set('price', priceFilter.value);
    }
    if (sortFilter && sortFilter.value && sortFilter.value !== 'featured') {
        params.set('sort', sortFilter.value);
    }
    
    const newURL = params.toString() ? `?${params.toString()}` : window.location.pathname;
    window.history.replaceState({}, '', newURL);
}

// Add to cart function (uses global HeatVault object)
function addToCart(productId) {
    if (window.HeatVault) {
        window.HeatVault.addToCart(productId);
    }
}
