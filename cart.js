// Cart page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    renderCartPage();
});

function renderCartPage() {
    const cartContent = document.getElementById('cartContent');
    if (!cartContent) return;

    if (cart.length === 0) {
        renderEmptyCart(cartContent);
    } else {
        renderCartItems(cartContent);
    }
}

function renderEmptyCart(container) {
    container.innerHTML = `
        <div class="empty-cart">
            <i class="fas fa-shopping-cart"></i>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
            <a href="products.html" class="btn btn-primary">Continue Shopping</a>
        </div>
    `;
}

function renderCartItems(container) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 0; // Free delivery
    const total = subtotal + delivery;

    container.innerHTML = `
        <div class="cart-layout">
            <div class="cart-items">
                ${cart.map(item => renderCartItem(item)).join('')}
                <div class="cart-actions">
                    <button class="clear-cart-btn" onclick="handleClearCart()">
                        <i class="fas fa-trash"></i> Clear Cart
                    </button>
                    <a href="products.html" class="continue-shopping-btn">
                        <i class="fas fa-arrow-left"></i> Continue Shopping
                    </a>
                </div>
            </div>
            
            <div class="order-summary">
                <h3 class="summary-title">Order Summary</h3>
                
                <div class="coupon-section">
                    <div class="coupon-title">Have a coupon?</div>
                    <form class="coupon-form" onsubmit="applyCoupon(event)">
                        <input type="text" class="coupon-input" placeholder="Enter coupon code" id="couponInput">
                        <button type="submit" class="apply-coupon-btn">Apply</button>
                    </form>
                </div>
                
                <div class="summary-row">
                    <span class="summary-label">Subtotal (${getTotalItems()} items)</span>
                    <span class="summary-value">£${subtotal.toFixed(2)}</span>
                </div>
                
                <div class="summary-row">
                    <span class="summary-label">Delivery</span>
                    <span class="summary-value">Free</span>
                </div>
                
                <div class="summary-row total-row">
                    <span class="summary-label">Total</span>
                    <span class="summary-value">£${total.toFixed(2)}</span>
                </div>
                
                <button class="checkout-btn" onclick="proceedToCheckout()">
                    <i class="fas fa-lock"></i> Proceed to Checkout
                </button>
                
                <div class="security-notice">
                    <i class="fas fa-shield-alt"></i>
                    Secure checkout powered by SSL encryption
                </div>
            </div>
        </div>
    `;
}

function renderCartItem(item) {
    return `
        <div class="cart-item" id="cart-item-${item.id}">
            <div class="item-image">
                <i class="${item.image}"></i>
            </div>
            
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-description">${getProductDescription(item.id)}</div>
                <div class="item-price">£${item.price.toFixed(2)} each</div>
            </div>
            
            <div class="quantity-controls">
                <button class="qty-btn" onclick="decreaseQuantity('${item.id}')" ${item.quantity <= 1 ? 'disabled' : ''}>
                    <i class="fas fa-minus"></i>
                </button>
                <input type="number" class="qty-input" value="${item.quantity}" 
                       min="1" max="99" onchange="updateItemQuantity('${item.id}', this.value)">
                <button class="qty-btn" onclick="increaseQuantity('${item.id}')">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            
            <div class="item-total">
                <strong>£${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
            
            <button class="remove-btn" onclick="removeItemFromCart('${item.id}')" 
                    title="Remove from cart">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
}

function getProductDescription(productId) {
    const product = products.find(p => p.id === productId);
    return product ? product.description : 'Product description';
}

function getTotalItems() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        saveCart();
        updateCartDisplay();
        renderCartPage();
        showNotification(`${item.name} quantity decreased`);
    }
}

function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        saveCart();
        updateCartDisplay();
        renderCartPage();
        showNotification(`${item.name} quantity increased`);
    }
}

function updateItemQuantity(productId, newQuantity) {
    const quantity = parseInt(newQuantity);
    if (quantity < 1 || quantity > 99 || isNaN(quantity)) {
        renderCartPage(); // Reset to current quantity
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        saveCart();
        updateCartDisplay();
        renderCartPage();
        showNotification(`${item.name} quantity updated`);
    }
}

function removeItemFromCart(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const itemName = item.name;
        
        // Add fade-out animation
        const itemElement = document.getElementById(`cart-item-${productId}`);
        if (itemElement) {
            itemElement.style.transition = 'opacity 0.3s ease';
            itemElement.style.opacity = '0';
            
            setTimeout(() => {
                removeFromCart(productId);
                renderCartPage();
                showNotification(`${itemName} removed from cart`);
            }, 300);
        } else {
            removeFromCart(productId);
            renderCartPage();
            showNotification(`${itemName} removed from cart`);
        }
    }
}

function handleClearCart() {
    if (cart.length === 0) return;
    
    // Show confirmation dialog
    const confirmed = confirm('Are you sure you want to remove all items from your cart?');
    if (confirmed) {
        clearCart();
        renderCartPage();
    }
}

function applyCoupon(event) {
    event.preventDefault();
    const couponInput = document.getElementById('couponInput');
    const couponCode = couponInput.value.trim().toUpperCase();
    
    if (!couponCode) {
        showNotification('Please enter a coupon code', 'error');
        return;
    }
    
    // Simulate coupon validation
    const validCoupons = {
        'SAVE10': { discount: 0.10, description: '10% off' },
        'WELCOME': { discount: 0.05, description: '5% off for new customers' },
        'BULK20': { discount: 0.20, description: '20% off bulk orders' }
    };
    
    if (validCoupons[couponCode]) {
        const coupon = validCoupons[couponCode];
        appliedCoupon = coupon;
        couponInput.value = '';
        renderCartPage();
        showNotification(`Coupon applied: ${coupon.description}`);
    } else {
        showNotification('Invalid coupon code', 'error');
    }
}

let appliedCoupon = null;

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    // In a real application, this would redirect to checkout page
    showNotification('Redirecting to secure checkout...', 'success');
    
    setTimeout(() => {
        // Simulate checkout process
        alert('This would redirect to the secure checkout process. For demo purposes, we\'ll just show this message.');
    }, 1500);
}

// Enhanced notification for cart page
function showCartNotification(message, type = 'success') {
    showNotification(message, type);
}

// Save cart state when leaving page
window.addEventListener('beforeunload', function() {
    saveCart();
});

// Handle browser back/forward navigation
window.addEventListener('popstate', function() {
    renderCartPage();
});

// Auto-save cart periodically (every 30 seconds)
setInterval(function() {
    if (cart.length > 0) {
        saveCart();
    }
}, 30000);

// Handle keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl/Cmd + Enter to proceed to checkout
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        proceedToCheckout();
    }
    
    // Escape to clear any active interactions
    if (event.key === 'Escape') {
        const activeElement = document.activeElement;
        if (activeElement && activeElement.tagName === 'INPUT') {
            activeElement.blur();
        }
    }
});

// Enhanced cart analytics (for tracking purposes)
function trackCartEvent(action, productId = null, quantity = null) {
    // In a real application, this would send analytics data
    console.log('Cart Event:', {
        action: action,
        productId: productId,
        quantity: quantity,
        timestamp: new Date().toISOString(),
        cartTotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        cartItemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    });
}

// Override cart functions to include analytics
const originalAddToCart = window.addToCart;
window.addToCart = function(productId) {
    originalAddToCart(productId);
    trackCartEvent('add', productId, 1);
};

const originalRemoveFromCart = window.removeFromCart;
window.removeFromCart = function(productId) {
    const item = cart.find(item => item.id === productId);
    const quantity = item ? item.quantity : 0;
    originalRemoveFromCart(productId);
    trackCartEvent('remove', productId, quantity);
};

const originalClearCart = window.clearCart;
window.clearCart = function() {
    const itemCount = cart.length;
    originalClearCart();
    trackCartEvent('clear', null, itemCount);
};

// Add item recommendations based on cart contents
function getRecommendedProducts() {
    if (cart.length === 0) return [];
    
    const cartCategories = [...new Set(cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return product ? product.category : null;
    }).filter(Boolean))];
    
    return products.filter(product => 
        cartCategories.includes(product.category) && 
        !cart.some(cartItem => cartItem.id === product.id)
    ).slice(0, 3);
}

// Add recommendations section to cart page
function addRecommendations() {
    const recommendations = getRecommendedProducts();
    if (recommendations.length === 0) return '';
    
    return `
        <div class="recommendations">
            <h3>You might also like</h3>
            <div class="recommendations-grid">
                ${recommendations.map(product => `
                    <div class="recommendation-item">
                        <div class="recommendation-image">
                            <i class="${product.image}"></i>
                        </div>
                        <div class="recommendation-details">
                            <h4>${product.name}</h4>
                            <p>£${product.price.toFixed(2)}</p>
                            <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}')">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}