// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentSlide = 0;
const slides = [
    {
        title: "NEW\nPRICE\nMARKED\nRANGE",
        subtitle: "AVAILABLE NOW",
        disclaimer: "ENJOY RESPONSIBLY",
        gradient: "linear-gradient(135deg, #2e7d32, #388e3c)"
    },
    {
        title: "PREMIUM\nWHOLESALE",
        subtitle: "BEST PRICES",
        disclaimer: "TRADE CUSTOMERS ONLY",
        gradient: "linear-gradient(135deg, #1a237e, #3949ab)"
    },
    {
        title: "FAST\nDELIVERY",
        subtitle: "SCOTLAND WIDE",
        disclaimer: "NEXT DAY DELIVERY",
        gradient: "linear-gradient(135deg, #d32f2f, #c62828)"
    }
];

// Sample products data
const products = [
    {
        id: '1',
        name: 'Premium Orange Juice',
        description: 'Fresh squeezed, 1L bottle',
        price: 3.49,
        category: 'soft-drinks',
        image: 'fas fa-wine-bottle'
    },
    {
        id: '2',
        name: 'Artisan Sourdough',
        description: 'Fresh baked daily, 800g loaf',
        price: 2.95,
        category: 'bakery',
        image: 'fas fa-bread-slice'
    },
    {
        id: '3',
        name: 'Aged Cheddar',
        description: '18-month aged, 200g block',
        price: 5.99,
        category: 'dairy',
        image: 'fas fa-cheese'
    },
    {
        id: '4',
        name: 'Greek Yogurt',
        description: 'Natural, thick & creamy, 500g',
        price: 4.25,
        category: 'dairy',
        image: 'fas fa-ice-cream'
    }
];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    startCarousel();
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        const dropdown = document.getElementById('accountDropdown');
        const button = event.target.closest('.account-btn');
        
        if (!button && dropdown) {
            dropdown.classList.remove('show');
        }
    });
});

// Search functionality
function handleSearch(event) {
    event.preventDefault();
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query) {
        // In a real application, you would redirect to search results page
        alert(`Searching for: ${query}`);
        // window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
}

// Account dropdown toggle
function toggleAccountDropdown() {
    const dropdown = document.getElementById('accountDropdown');
    dropdown.classList.toggle('show');
}

// Carousel functionality
function startCarousel() {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        updateHeroBanner();
        updateCarouselIndicators();
    }, 5000); // Change slide every 5 seconds
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateHeroBanner();
    updateCarouselIndicators();
}

function updateHeroBanner() {
    const heroBanner = document.querySelector('.hero-banner');
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDisclaimer = document.querySelector('.hero-disclaimer');
    
    if (heroBanner && heroTitle && heroSubtitle && heroDisclaimer) {
        const slide = slides[currentSlide];
        
        // Update background
        heroBanner.style.background = slide.gradient;
        
        // Update text content
        heroTitle.innerHTML = slide.title.replace(/\n/g, '<br>');
        heroSubtitle.textContent = slide.subtitle;
        heroDisclaimer.textContent = slide.disclaimer;
    }
}

function updateCarouselIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Shopping cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        alert('Product not found');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
    }
    
    saveCart();
    updateCartDisplay();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showNotification('Item removed from cart');
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            updateCartDisplay();
        }
    }
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartDisplay();
    showNotification('Cart cleared');
}

function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.querySelector('.cart-total');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        if (totalItems > 0) {
            cartCount.classList.add('show');
        } else {
            cartCount.classList.remove('show');
        }
    }
    
    if (cartTotal) {
        cartTotal.textContent = `£${totalPrice.toFixed(2)}`;
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Notification system
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                color: #333;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10000;
                transform: translateX(400px);
                opacity: 0;
                transition: all 0.3s ease;
            }
            
            .notification.show {
                transform: translateX(0);
                opacity: 1;
            }
            
            .notification-success {
                border-left: 4px solid #4caf50;
            }
            
            .notification-error {
                border-left: 4px solid #f44336;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .notification-success .fa-check-circle {
                color: #4caf50;
            }
            
            .notification-error .fa-exclamation-circle {
                color: #f44336;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Category filtering (for products page)
function filterByCategory(category) {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    displayProducts(filteredProducts);
}

// Search products (for products page)
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    displayProducts(filteredProducts);
}

// Display products (for products page)
function displayProducts(productsToShow) {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search" style="font-size: 4rem; color: #ccc; margin-bottom: 20px;"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or browse our categories.</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image">
                <i class="${product.image}"></i>
            </div>
            <h4>${product.name}</h4>
            <p>${product.description}</p>
            <div class="product-footer">
                <span class="price">£${product.price.toFixed(2)}</span>
                <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}')">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Form validation helper
function validateForm(formElement) {
    let isValid = true;
    const requiredFields = formElement.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });
    
    return isValid;
}

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation (UK format)
function validatePhone(phone) {
    const phoneRegex = /^(\+44|0)[1-9]\d{8,9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Price formatting
function formatPrice(price) {
    return `£${price.toFixed(2)}`;
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Create debounced search function
const debouncedSearch = debounce(searchProducts, 300);

// Initialize search input with debouncing (for products page)
function initializeSearch() {
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            debouncedSearch(e.target.value);
        });
    }
}

// Lazy loading for images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is loaded
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Back to top button functionality
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'back-to-top';
    button.setAttribute('aria-label', 'Back to top');
    
    // Add styles
    const styles = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: var(--brand-red);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
        }
        
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }
        
        .back-to-top:hover {
            background-color: var(--brand-red-dark);
            transform: translateY(-2px);
        }
    `;
    
    if (!document.querySelector('#back-to-top-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'back-to-top-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    });
    
    document.body.appendChild(button);
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', createBackToTopButton);