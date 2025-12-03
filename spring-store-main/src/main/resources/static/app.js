// API Base URL
const API_BASE = 'http://localhost:8080/api';

// State
let products = [];
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    document.getElementById('cartIcon').addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    document.getElementById('cartOverlay').addEventListener('click', toggleCart);
    document.getElementById('checkoutBtn').addEventListener('click', showCheckout);
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
    document.getElementById('backToProducts').addEventListener('click', backToProducts);

    // Auth modal listeners
    document.getElementById('loginBtn').addEventListener('click', toggleAuthModal);
    document.getElementById('closeAuth').addEventListener('click', toggleAuthModal);
    document.getElementById('authOverlay').addEventListener('click', toggleAuthModal);
    document.getElementById('loginTab').addEventListener('click', () => switchAuthTab('login'));
    document.getElementById('signupTab').addEventListener('click', () => switchAuthTab('signup'));
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
}

// Load Products
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}/products`);
        products = await response.json();
        displayProducts();
        loadCart();
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('productsContainer').innerHTML =
            '<div class="loading">Error loading products. Please make sure the server is running.</div>';
    }
}

// Display Products
function displayProducts() {
    const container = document.getElementById('productsContainer');

    if (products.length === 0) {
        container.innerHTML = '<div class="loading">No products available</div>';
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${getProductIcon(product.categoryName)}</div>
            <span class="product-category">${product.categoryName}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Get Product Icon based on category
function getProductIcon(category) {
    const icons = {
        'Laptops': '💻',
        'Desktops': '🖥️',
        'Monitors': '🖥️',
        'Accessories': '⌨️'
    };
    return icons[category] || '📦';
}

// Add to Cart
async function addToCart(productId) {
    try {
        const response = await fetch(`${API_BASE}/cart/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                productId: productId,
                quantity: 1
            })
        });

        if (response.ok) {
            await loadCart();
            showNotification('Product added to cart!');
        }
    } catch (error) {
        console.error('Error adding to cart:', error);
        showNotification('Error adding to cart', 'error');
    }
}

// Load Cart
async function loadCart() {
    try {
        const response = await fetch(`${API_BASE}/cart`);
        const data = await response.json();
        cart = data.items || [];
        updateCartUI(data.total || 0);
    } catch (error) {
        console.error('Error loading cart:', error);
    }
}

// Update Cart UI
function updateCartUI(total) {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-header">
                    <span class="cart-item-name">${item.productName}</span>
                    <button class="remove-item" onclick="removeFromCart(${item.productId})">Remove</button>
                </div>
                <div class="cart-item-details">
                    Quantity: ${item.quantity} × $${item.price.toFixed(2)}
                </div>
                <div class="cart-item-price">$${item.subtotal.toFixed(2)}</div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    // Update total
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Remove from Cart
async function removeFromCart(productId) {
    try {
        const response = await fetch(`${API_BASE}/cart/${productId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            await loadCart();
            showNotification('Item removed from cart');
        }
    } catch (error) {
        console.error('Error removing from cart:', error);
    }
}

// Toggle Cart
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    const cartOverlay = document.getElementById('cartOverlay');

    cartModal.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// Show Checkout
function showCheckout() {
    toggleCart();
    document.getElementById('productsSection').style.display = 'none';
    document.getElementById('checkoutSection').classList.add('active');

    // Track checkout initiated
    fetch(`${API_BASE}/analytics/checkout-initiated`, { method: 'POST' })
        .catch(err => console.error('Error tracking analytics:', err));
}

// Handle Checkout
async function handleCheckout(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const orderRequest = {
        customerName: formData.get('name'),
        email: formData.get('email'),
        address: formData.get('address'),
        paymentMethod: formData.get('paymentMethod'),
        items: cart
    };

    try {
        const response = await fetch(`${API_BASE}/orders/checkout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderRequest)
        });

        if (response.ok) {
            const result = await response.json();
            showSuccess(result);
            cart = [];
            updateCartUI(0);
        }
    } catch (error) {
        console.error('Error during checkout:', error);
        showNotification('Error processing order', 'error');
    }
}

// Show Success
function showSuccess(orderData) {
    document.getElementById('checkoutSection').classList.remove('active');
    const successMessage = document.getElementById('successMessage');

    successMessage.innerHTML = `
        <div class="success-icon">✅</div>
        <h2>Order Placed Successfully!</h2>
        <p style="margin: 1rem 0; color: var(--text-secondary);">
            Order ID: ${orderData.orderId}<br>
            Total: $${orderData.total.toFixed(2)}<br>
            Payment Method: ${orderData.paymentMethod}
        </p>
        <p style="color: var(--text-secondary);">
            A confirmation email has been sent to ${orderData.email}
        </p>
        <button class="btn-primary" id="backToProductsSuccess" 
                onclick="backToProducts()" style="margin-top: 2rem;">
            Continue Shopping
        </button>
    `;

    successMessage.classList.add('active');
}

// Back to Products
function backToProducts() {
    // Track checkout abandonment
    fetch(`${API_BASE}/analytics/checkout-abandoned`, { method: 'POST' })
        .catch(err => console.error('Error tracking analytics:', err));

    document.getElementById('productsSection').style.display = 'block';
    document.getElementById('checkoutSection').classList.remove('active');
    document.getElementById('successMessage').classList.remove('active');
    document.getElementById('checkoutForm').reset();
}

// Show Notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : 'var(--danger-color)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Toggle Auth Modal
function toggleAuthModal() {
    const authModal = document.getElementById('authModal');
    const authOverlay = document.getElementById('authOverlay');

    authModal.classList.toggle('active');
    authOverlay.classList.toggle('active');
}

// Switch Auth Tab
function switchAuthTab(tab) {
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const authTitle = document.getElementById('authTitle');

    if (tab === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        authTitle.textContent = 'Welcome Back!';
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.style.display = 'block';
        loginForm.style.display = 'none';
        authTitle.textContent = 'Create Account';
    }
}

// Handle Login
async function handleLogin(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const credentials = {
        email: formData.get('email'),
        password: formData.get('password')
    };

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credentials)
        });

        if (response.ok) {
            const data = await response.json();

            // Store user info
            sessionStorage.setItem('userEmail', data.email);
            sessionStorage.setItem('userName', data.name);

            showNotification('Login successful!');
            toggleAuthModal();
            updateLoginButton(data.email);
            e.target.reset();
        } else {
            showNotification('Invalid email or password', 'error');
        }
    } catch (error) {
        console.error('Error during login:', error);
        showNotification('Login failed. Please try again.', 'error');
    }
}

// Handle Signup
async function handleSignup(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password')
    };

    try {
        const response = await fetch(`${API_BASE}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (response.ok) {
            showNotification('Account created successfully! Please login.');
            switchAuthTab('login');
            e.target.reset();
        } else {
            const error = await response.text();
            showNotification('Signup failed: ' + error, 'error');
        }
    } catch (error) {
        console.error('Error during signup:', error);
        showNotification('Signup failed. Please try again.', 'error');
    }
}

// Update Login Button
function updateLoginButton(email) {
    const loginBtn = document.getElementById('loginBtn');
    if (email) {
        loginBtn.textContent = `👤 ${email.split('@')[0]}`;
        loginBtn.onclick = logout;
    } else {
        loginBtn.textContent = '👤 Login';
        loginBtn.onclick = toggleAuthModal;
    }
}

// Logout
function logout() {
    sessionStorage.removeItem('authHeader');
    sessionStorage.removeItem('userEmail');
    updateLoginButton(null);
    showNotification('Logged out successfully');
}

// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', () => {
    const userEmail = sessionStorage.getItem('userEmail');
    if (userEmail) {
        updateLoginButton(userEmail);
    }
});

