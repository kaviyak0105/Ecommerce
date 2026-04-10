// ==========================================
// KARVI GIFTS - MAIN APPLICATION JAVASCRIPT
// ==========================================

// ========== GLOBAL STATE ==========
let cart = JSON.parse(localStorage.getItem('karviCart')) || [];
let currentUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;
let orderHistory = JSON.parse(localStorage.getItem('karviOrders')) || [];
let wishlist = JSON.parse(localStorage.getItem(
    currentUser ? 'karviWishlist_' + currentUser.email : 'karviWishlist'
)) || [];

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    updateNavBadges();
    initializeEventListeners();
    
    if (typeof initializeFirebase === 'function') {
        try { initializeFirebase(); } catch(e) { console.warn('Firebase init failed', e); }
    }
    
    checkLoginStatus(); 
    initializeLoginPage();
});
function initializeLoginPage() {
    // Check if user is on login.html and already logged in
    if (window.location.pathname.includes('login.html') && currentUser) {
        showUserProfile();
    }
}

// ========== UTILITY FUNCTIONS ==========

function saveCart() {
    localStorage.setItem('karviCart', JSON.stringify(cart));
    updateNavBadges();
}

function saveWishlist() {
    const key = currentUser ? 'karviWishlist_' + currentUser.email : 'karviWishlist';
    localStorage.setItem(key, JSON.stringify(wishlist));
    updateNavBadges();
}

function saveUser(userData) {
    currentUser = userData;
    localStorage.setItem('loggedInUser', JSON.stringify(userData));
    // backward compatibility style
    localStorage.setItem('karviUser', JSON.stringify(userData));
}

function logout() {
    currentUser = null;
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('karviUser');

    const userNameElem = document.getElementById('user-name');
    if (userNameElem) userNameElem.textContent = 'Login';

    checkLoginStatus();

    if (window.location.pathname.includes('login.html')) {
        const loginPage = document.getElementById('login-page');
        const userProfile = document.getElementById('user-profile');

        if (loginPage) loginPage.style.display = 'block';
        if (userProfile) userProfile.style.display = 'none';

        toggleAuthForm('login');
    } else {
        window.location.href = 'login.html';
    }
}


function updateNavBadges() {
    const cartBadge = document.getElementById('cart-badge');
    const wishlistBadge = document.getElementById('wishlist-badge');
    
    if (cartBadge) cartBadge.textContent = cart.length;
    if (wishlistBadge) wishlistBadge.textContent = wishlist.length;
}

function checkLoginStatus() {
    // ✅ Always fresh load from localStorage
    currentUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;
    
    const userNameElement = document.getElementById('user-name');
    if (currentUser && userNameElement) {
        userNameElement.textContent = currentUser.name.split(' ')[0] || currentUser.email;
        wishlist = JSON.parse(localStorage.getItem('karviWishlist_' + currentUser.email)) || [];
    } else if (userNameElement) {
        userNameElement.textContent = 'Login';
        wishlist = [];
    }
    updateNavBadges();
}

function getCurrentUserFromLocalStorage() {
    currentUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;
    return currentUser;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '½';
    return stars.padEnd(5, '☆');
}

function getProductById(productId) {
    if (productId === 'tshirt-featured' || productId === 'tshirt' || productId === 999) {
        // T-shirt product object for manual card section
        return {
            id: 'tshirt-featured',
            name: 'Karvi Premium T-Shirt',
            category: 'tshirt',
            price: 399,
            rating: 4.7,
            reviews: 112,
            images: 'images/Tshirt.png',
            emoji: '👕',
            colors: ['White'], 
            sizes: ['S', 'M', 'L', 'XL', 'XXL'],
            description: 'High-quality customizable t-shirt'
        };
    }

    const numericId = Number(productId);
    return productsData.find(p => p.id === numericId || p.id === productId);
}

// ========== PRODUCT CARD GENERATION ==========

function createProductCard(product) {
    const inWishlist = wishlist.some(item => String(item.id) === String(product.id));
    const wishlistClass = inWishlist ? 'added' : '';
    
    const colorSwatches = product.colors ? product.colors.map(color => `
        <span style="display:inline-block; width:14px; height:14px; border-radius:50%; margin-right:4px; border: 1px solid #ccc; background:${color.toLowerCase()};" title="${color}"></span>
    `).join('') : '';

    const sizeInfo = product.size ? `<div style="font-size:0.85rem; color: var(--primary-color); font-weight:600; margin-bottom:0.4rem;">Size: ${product.size}</div>` : '';

    return `
        <div class="product-card" data-category="${product.category.toLowerCase()}" data-product-id="${product.id}">
            <div class="product-info" style="padding: 1rem 1.5rem 0;">
                <div class="product-category">${product.category}</div>
                ${sizeInfo}
                <h3 class="product-name" style="font-weight: 700; margin-bottom: 0.5rem;">${product.name}</h3>
                ${product.colors ? `<div style="margin-bottom:0.65rem;">${colorSwatches}</div>` : ''}
                <div class="product-price" style="margin-bottom: 0.5rem;">₹${product.price}</div>
                <div class="product-rating" style="margin-bottom: 1rem;">
                    <span class="rating-stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">${product.reviews} reviews</span>
                </div>
            </div>
            <div class="product-image">
                <img src="${product.images}" alt="${product.name}" style="max-height: 100%; max-width: 100%; object-fit: contain;">
            </div>
            <div class="product-info" style="padding: 0 1.5rem 1.5rem; margin-top: 1.5rem;">
                <div>
    <div class="product-actions" style="display:flex; gap:0.5rem; margin-bottom:0.5rem;">
        <button class="btn-wishlist ${wishlistClass}" onclick="toggleWishlist('${product.id}', event)" title="Add to Wishlist">♡</button>
        <button class="btn-add-cart" style="flex:1;" onclick="openPreviewModal('${product.id}')">Add to Cart</button>
        <button onclick="openProductReviews('${product.id}', '${product.name}')" 
            style="padding:0.5rem 0.75rem; background:white; border:2px solid var(--primary-color); color:var(--primary-color); border-radius:8px; cursor:pointer; font-size:1rem;">⭐</button>
    </div>
</div>
            </div>
        </div>
    `;
}

function displayProducts(productsToDisplay = productsData) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.style.opacity = '0';
    setTimeout(() => {
        productsGrid.innerHTML = productsToDisplay.map(product => createProductCard(product)).join('');
        productsGrid.style.opacity = '1';
    }, 120);
}

// ========== WISHLIST FUNCTIONALITY ==========

function toggleWishlist(productId, event) {
    event.stopPropagation();
    const product = getProductById(productId) || productsData.find(p => p.id === productId);
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
    } else if (product) {
        wishlist.push({
            id: productId,
            name: product.name,
            category: product.category,
            price: product.price,
            images: product.images || product.image || product.img || 'images/placeholder.png',
            emoji: product.emoji || '',
            rating: product.rating || 0,
            reviews: product.reviews || 0
        });
    }
    
    saveWishlist();
    
    // Update button state
    event.target.classList.toggle('added');
    
    // Update display if on wishlist page
    if (document.getElementById('wishlist-grid')) {
        displayWishlist();
    }
}

function displayWishlist() {
    const wishlistGrid = document.getElementById('wishlist-grid');
    if (!wishlistGrid) return;
    
    if (wishlist.length === 0) {
        wishlistGrid.innerHTML = `
            <div style="grid-column: 1/-1;">
                <div class="empty-state">
                    <div class="empty-state-icon">💝</div>
                    <h2>Your Wishlist is Empty</h2>
                    <p>Start adding your favorite products to your wishlist!</p>
                    <a href="products.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            </div>
        `;
        return;
    }
   wishlistGrid.innerHTML = wishlist.map(product => {
    const productImage = product.image || product.images || product.img || 'images/placeholder.png';

    return `
        <div class="product-card wishlist-card">
            <div class="wishlist-image-wrapper">
                <div class="wishlist-image">
                    <img src="${productImage}" alt="${product.name}" />
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">₹${product.price}</div>
                <div class="product-rating">
                    <span class="rating-stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">${product.reviews} reviews</span>
                </div>
                <div class="product-actions">
                    <button class="btn-wishlist added" onclick="toggleWishlist('${product.id}', event)" title="Remove from Wishlist">♡</button>
                    <button class="btn-add-cart" onclick="openPreviewModal('${product.id}')">Add to Cart</button>
                    </div>
            </div>
        </div>
    `;
}).join('');
}

// ========== PRODUCT PREVIEW MODAL ==========

function openPreviewModal(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const modal = document.getElementById('preview-modal');
    const modalContent = document.getElementById('modal-preview-content');

    let productDetails = `<strong>Category:</strong> ${product.category}<br>`;

    if (product.shape) productDetails += `<strong>Shape:</strong> ${product.shape}<br>`;
    if (product.brand) productDetails += `<strong>Brand:</strong> ${product.brand}<br>`;
    if (product.model) productDetails += `<strong>Model:</strong> ${product.model}<br>`;

    const productCard = document.querySelector(`.product-card[data-product-id="${productId}"]`);
    const activeSizeButton = document.querySelector('#tshirt-card .size-pill.active');
    const currentSize = activeSizeButton ? activeSizeButton.getAttribute('data-size') : 'S';

    modalContent.innerHTML = `
        <span class="close-btn" onclick="closePreviewModal()">&times;</span>
        <div style="text-align: center; margin-bottom: 2rem;">
            <div style="margin-bottom: 1rem;">
                <img src="${product.images || product.image || product.img || 'images/placeholder.png'}" alt="${product.name}"
                     style="width: 220px; height: 220px; object-fit: contain; border-radius: 12px; background: #fff; padding: 10px;">
            </div>
            <h2>${product.name}</h2>
            <p style="color: var(--text-light); margin-bottom: 1rem;">${product.description || ''}</p>
            <p style="font-size: 1.5rem; color: var(--primary-color); margin-bottom: 1rem;">₹${product.price}</p>
        </div>

        <div style="background: var(--light-color); padding: 1rem; border-radius: 8px; margin-bottom: 2rem;">
            ${productDetails}
            ${product.sizes ? `<strong>Available Sizes:</strong> ${product.sizes.join(', ')}<br>` : ''}
        </div>

        ${product.sizes && product.id !== 'tshirt-featured' ? `
<div class="form-group">
    <label for="preview-size">Select Size:</label>
    <select id="preview-size">
        ${product.sizes.map(size => `<option value="${size}" ${size === currentSize ? 'selected' : ''}>${size}</option>`).join('')}
    </select>
</div>
` : product.id === 'tshirt-featured' ? `<input type="hidden" id="preview-size" value="${currentSize}">` : ''}

        ${product.colors ? `
        <div class="form-group">
            <label for="preview-color">Select Color:</label>
            <select id="preview-color">
                ${product.colors.map(color => `<option value="${color}">${color}</option>`).join('')}
            </select>
        </div>
        ` : ''}

        <div class="form-group">
            <label for="preview-image">Upload Your Image:</label>
            <input type="file" id="preview-image" accept="image/*" />
            <div id="preview-image-error" style="color: #e74c3c; font-size: 0.85rem; margin-top: 0.25rem; display: none;">Please upload your image before adding to cart</div>
            <small style="color: var(--text-light); display: block; margin-top: 0.5rem;">Drag your photo to personalize this product (JPG, PNG)</small>
            
            <!-- Image Preview Container -->
            <div id="preview-image-container" style="margin-top: 1rem; display: none; text-align: center;">
                <p style="font-weight: 600; margin-bottom: 0.5rem; color: var(--primary-color);">Image Preview:</p>
                <img id="preview-image-display" src="" alt="Preview" style="max-width: 100%; max-height: 250px; border-radius: 8px; border: 2px solid var(--primary-color); padding: 8px; background: #f9f9f9;">
            </div>
        </div>

        <div class="form-group">
            <label for="preview-message">Custom Message (Optional):</label>
            <textarea id="preview-message" placeholder="Add a special message..." style="width: 100%; resize: vertical; min-height: 80px; padding: 0.5rem; border: 2px solid var(--border-color); border-radius: 6px;"></textarea>
        </div>

        <button class="btn btn-primary" onclick="addPreviewToCart('${productId}')" style="width: 100%; margin-top: 1.5rem;">Add to Cart</button>
    `;

    modal.style.display = 'block';
}

function closePreviewModal() {
    document.getElementById('preview-modal').style.display = 'none';
}



function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #F5AFAF, #F0949F);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(245, 175, 175, 0.3);
        z-index: 9999;
        animation: slideInUp 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========== CART FUNCTIONALITY ==========

function displayCart() {
    const cartTable = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartTable) return;
    
    if (cart.length === 0) {
        cartTable.innerHTML = `
            <tr><td colspan="6">
                <div class="empty-state">
                    <div class="empty-state-icon">🛒</div>
                    <h2>Your Cart is Empty</h2>
                    <p>Add some amazing personalized gifts to get started!</p>
                    <a href="products.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            </td></tr>
        `;
        if (cartSummary) cartSummary.innerHTML = '';
        return;
    }
    
    cartTable.innerHTML = cart.map((item, index) => `
        <tr>
            <td>
                <div class="cart-item-image">
                    ${item.images ? `
                        <img src="${item.images}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" />
                    ` : `${item.emoji}`}
                </div>
            </td>
            <td>
                <strong>${item.name}</strong><br>
                <small style="color: var(--text-light);">${item.category}</small>
                ${item.size ? `<br><small style="color: var(--primary-color);">Size: ${item.size}</small>` : ''}
                ${item.color ? `<br><small style="color: var(--primary-color);">Color: ${item.color}</small>` : ''}
                ${item.customMessage ? `<br><small style="color: var(--primary-color);">Message: ${item.customMessage}</small>` : ''}
                ${item.customImageName ? `<br><small style="color: var(--text-light);">Uploaded image: ${item.customImageName}</small>` : ''}
            </td>
            <td>₹${item.price}</td>
            <td>${item.quantity}</td>
            <td>₹${item.price * item.quantity}</td>
            <td>
                <span class="remove-btn" onclick="removeFromCart('${item.id}')">Delete</span>
            </td>
        </tr>
    `).join('');
    
    updateCartSummary();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    displayCart();
}

function updateCartSummary() {
    const cartSummary = document.getElementById('cart-summary');
    if (!cartSummary) return;
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + shipping + tax;
    
    cartSummary.innerHTML = `
        <div class="summary-row">
            <span>Subtotal:</span>
            <span>₹${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping:</span>
            <span>₹${shipping}</span>
        </div>
        <div class="summary-row">
            <span>Tax (18% GST):</span>
            <span>₹${tax.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
            <strong>Total:</strong>
            <strong>₹${total.toFixed(2)}</strong>
        </div>

        <!-- Payment Method Section -->
        <div class="payment-section">
            <h3 style="color: var(--primary-color); margin-bottom: 1rem; font-size: 1.2rem;">Choose Payment Method</h3>

            <div class="payment-methods">
                <label class="payment-method-card" for="cod">
                    <input type="radio" id="cod" name="payment-method" value="cod" checked>
                    <div class="payment-content">
                        <div class="payment-icon">💰</div>
                        <div class="payment-details">
                            <div class="payment-title">Cash on Delivery</div>
                            <div class="payment-desc">Pay when you receive your order</div>
                        </div>
                    </div>
                </label>

                <label class="payment-method-card" for="upi">
                    <input type="radio" id="upi" name="payment-method" value="upi">
                    <div class="payment-content">
                        <div class="payment-icon">📱</div>
                        <div class="payment-details">
                            <div class="payment-title">UPI Payment</div>
                            <div class="payment-desc">Pay using UPI apps like GPay, PhonePe</div>
                        </div>
                    </div>
                </label>

                <label class="payment-method-card" for="card">
                    <input type="radio" id="card" name="payment-method" value="card">
                    <div class="payment-content">
                        <div class="payment-icon">💳</div>
                        <div class="payment-details">
                            <div class="payment-title">Credit / Debit Card</div>
                            <div class="payment-desc">Visa, Mastercard, RuPay accepted</div>
                        </div>
                    </div>
                </label>

                <label class="payment-method-card" for="netbanking">
                    <input type="radio" id="netbanking" name="payment-method" value="netbanking">
                    <div class="payment-content">
                        <div class="payment-icon">🏦</div>
                        <div class="payment-details">
                            <div class="payment-title">Net Banking</div>
                            <div class="payment-desc">Pay through your bank account</div>
                        </div>
                    </div>
                </label>
            </div>

            <!-- Dynamic Payment Fields -->
            <div id="payment-fields" style="margin-top: 1.5rem;">
                <!-- Payment fields will be loaded here based on selection -->
            </div>
        </div>

        <!-- Coupon Section -->
<div class="coupon-section" style="margin-top: 1.5rem; padding: 1.5rem; background: var(--light-color); border-radius: 10px;">
    <h3 style="color: var(--primary-color); margin-bottom: 1rem; font-size: 1.1rem;">🏷️ Apply Coupon</h3>
    <div style="display: flex; gap: 0.5rem;">
        <input type="text" id="coupon-input" placeholder="Enter coupon code" 
            style="flex: 1; padding: 0.75rem; border: 2px solid var(--border-color); border-radius: 8px; font-size: 1rem; text-transform: uppercase;"
            oninput="this.value = this.value.toUpperCase()">
        <button onclick="applyCoupon()" class="btn btn-primary" style="padding: 0.75rem 1.5rem;">Apply</button>
    </div>
    <div id="coupon-message" style="margin-top: 0.75rem; font-size: 0.9rem;"></div>
    <div id="coupon-discount-row" style="display:none; justify-content: space-between; margin-top: 0.75rem; color: green; font-weight: 600;">
        <span>Discount:</span>
        <span id="coupon-discount-amount"></span>
    </div>
</div>

<button class="btn btn-primary" onclick="validateAndCheckout()" style="width: 100%; margin-top: 1.5rem;">
    Place Order
</button>
    `;

    // Initialize payment method functionality
    initializePaymentMethods();
}

function proceedToCheckout() {
    if (!currentUser) {
        alert('Please login to proceed with checkout');
        window.location.href = 'login.html';
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    placeOrder();
}

function validateAndCheckout() {
    if (!currentUser) {
        alert('Please login to proceed with checkout');
        window.location.href = 'login.html';
        return;
    }

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Get selected payment method
    const selectedPayment = document.querySelector('input[name="payment-method"]:checked');
    if (!selectedPayment) {
        alert('Please select a payment method');
        return;
    }

    const paymentMethod = selectedPayment.value;

    // Validate payment details based on method
    if (!validatePaymentDetails(paymentMethod)) {
        return;
    }

    // If validation passes, proceed with order
    placeOrder();
}

function validatePaymentDetails(paymentMethod) {
    // Clear previous errors
    document.querySelectorAll('.payment-field-group').forEach(group => {
        group.classList.remove('error');
    });

    switch (paymentMethod) {
        case 'cod':
            // No validation needed for COD
            return true;

        case 'upi':
            const upiId = document.getElementById('upi-id');
            if (!upiId || !upiId.value.trim()) {
                showFieldError('upi-id', 'Please enter your UPI ID');
                return false;
            }
            // Basic UPI ID validation
            const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/;
            if (!upiPattern.test(upiId.value.trim())) {
                showFieldError('upi-id', 'Please enter a valid UPI ID (e.g., user@paytm)');
                return false;
            }
            return true;

        case 'card':
            const cardNumber = document.getElementById('card-number');
            const cardHolder = document.getElementById('card-holder');
            const expiryDate = document.getElementById('expiry-date');
            const cvv = document.getElementById('cvv');

            if (!cardNumber || !cardNumber.value.trim()) {
                showFieldError('card-number', 'Please enter your card number');
                return false;
            }
            if (!cardHolder || !cardHolder.value.trim()) {
                showFieldError('card-holder', 'Please enter card holder name');
                return false;
            }
            if (!expiryDate || !expiryDate.value.trim()) {
                showFieldError('expiry-date', 'Please enter expiry date');
                return false;
            }
            if (!cvv || !cvv.value.trim()) {
                showFieldError('cvv', 'Please enter CVV');
                return false;
            }

            // Enhanced card number validation
            const cleanCardNumber = cardNumber.value.replace(/\s/g, '');
            if (cleanCardNumber.length < 13 || cleanCardNumber.length > 19 || !/^\d+$/.test(cleanCardNumber)) {
                showFieldError('card-number', 'Please enter a valid card number (13-19 digits)');
                return false;
            }

            // Enhanced expiry validation with date checking
            const expiryPattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
            if (!expiryPattern.test(expiryDate.value)) {
                showFieldError('expiry-date', 'Please enter expiry date in MM/YY format');
                return false;
            } else {
                const [month, year] = expiryDate.value.split('/');
                const currentDate = new Date();
                const currentYear = currentDate.getFullYear() % 100;
                const currentMonth = currentDate.getMonth() + 1;

                if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
                    showFieldError('expiry-date', 'Card has expired');
                    return false;
                }
            }

            // Enhanced CVV validation
            const cvvPattern = /^\d{3,4}$/;
            if (!cvvPattern.test(cvv.value)) {
                showFieldError('cvv', 'Please enter a valid CVV (3-4 digits)');
                return false;
            }

            return true;

        case 'netbanking':
            const selectedBank = document.getElementById('bank-select');
            if (!selectedBank || !selectedBank.value) {
                showFieldError('bank-select', 'Please select your bank');
                return false;
            }
            return true;

        default:
            alert('Please select a valid payment method');
            return false;
    }
}

function showFieldError(fieldId, message) {
    const fieldGroup = document.getElementById(fieldId).closest('.payment-field-group');
    fieldGroup.classList.add('error');
    const errorElement = fieldGroup.querySelector('.payment-error') || document.createElement('div');
    errorElement.className = 'payment-error';
    errorElement.textContent = message;
    if (!fieldGroup.querySelector('.payment-error')) {
        fieldGroup.appendChild(errorElement);
    }
}

function initializePaymentMethods() {
    const paymentRadios = document.querySelectorAll('input[name="payment-method"]');
    const paymentFields = document.getElementById('payment-fields');

    // Set default selection (COD)
    updatePaymentFields('cod');

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            updatePaymentFields(this.value);
        });
    });
}

function updatePaymentFields(paymentMethod) {
    const paymentFields = document.getElementById('payment-fields');

    switch (paymentMethod) {
        case 'cod':
            paymentFields.innerHTML = `
                <div class="payment-fields">
                    <div style="text-align: center; color: var(--primary-color); font-weight: 600;">
                        ✅ You will pay ₹${calculateTotal().toFixed(2)} when your order is delivered
                    </div>
                </div>
            `;
            break;

        case 'upi':
            paymentFields.innerHTML = `
                <div class="payment-fields">
                    <div class="payment-field-group">
                        <label for="upi-id">UPI ID</label>
                        <input type="text" id="upi-id" placeholder="Enter your UPI ID (e.g., user@paytm)" required>
                        <small style="color: var(--text-light); font-size: 0.8rem;">Supported: GPay, PhonePe, Paytm, Amazon Pay, etc.</small>
                    </div>
                </div>
            `;
            break;

        case 'card':
            paymentFields.innerHTML = `
                <div class="payment-fields">
                    <div class="payment-field-group">
                        <label for="card-number">Card Number</label>
                        <input type="text" id="card-number" placeholder="1234 5678 9012 3456" maxlength="19" required>
                    </div>
                    <div class="payment-field-group">
                        <label for="card-holder">Card Holder Name</label>
                        <input type="text" id="card-holder" placeholder="John Doe" required>
                    </div>
                    <div class="card-details-row">
                        <div class="payment-field-group">
                            <label for="expiry-date">Expiry Date</label>
                            <input type="text" id="expiry-date" placeholder="MM/YY" maxlength="5" required>
                        </div>
                        <div class="payment-field-group">
                            <label for="cvv">CVV</label>
                            <input type="text" id="cvv" placeholder="123" maxlength="4" required>
                        </div>
                    </div>
                </div>
            `;
            break;

        case 'netbanking':
            paymentFields.innerHTML = `
                <div class="payment-fields">
                    <div class="payment-field-group">
                        <label for="bank-select">Select Your Bank</label>
                        <select id="bank-select" required>
                            <option value="">Choose your bank</option>
                            <option value="sbi">State Bank of India</option>
                            <option value="hdfc">HDFC Bank</option>
                            <option value="icici">ICICI Bank</option>
                            <option value="axis">Axis Bank</option>
                            <option value="pnb">Punjab National Bank</option>
                            <option value="kotak">Kotak Mahindra Bank</option>
                            <option value="yes">Yes Bank</option>
                            <option value="other">Other Banks</option>
                        </select>
                    </div>
                </div>
            `;
            break;

        default:
            paymentFields.innerHTML = '';
    }
}

function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const tax = subtotal * 0.18;
    const discount = getCouponDiscount();
    return subtotal + shipping + tax - discount;
}

// Utility functions for payment form formatting
function formatCardNumber(input) {
    let value = input.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = '';

    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formattedValue += ' ';
        }
        formattedValue += value[i];
    }

    input.value = formattedValue;
}

function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');

    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }

    input.value = value;
}

// Add event listeners for payment form formatting
document.addEventListener('input', function(e) {
    if (e.target.id === 'card-number') {
        formatCardNumber(e.target);
    } else if (e.target.id === 'expiry-date') {
        formatExpiryDate(e.target);
    }
});

function showErrorMessage(message) {
    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #f8d7da;
        border: 2px solid #f5c6cb;
        color: #721c24;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 1rem;
        z-index: 10000;
        max-width: 500px;
        text-align: center;
    `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

function placeOrder() {
    if (!currentUser) {
        showErrorMessage('Please login first to place an order!');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1200);
        return;
    }

    if (cart.length === 0) {
        showErrorMessage('Your cart is empty!');
        return;
    }

// Check both storage locations
const userAddresses = JSON.parse(localStorage.getItem('karviAddresses')) || {};
let address = userAddresses[currentUser.email];

// Fallback: check karviUser.address
if (!address) {
    const karviUser = JSON.parse(localStorage.getItem('karviUser')) || {};
    address = karviUser.address || null;
}

// Convert mobileNumber → phone if needed
if (address && address.mobileNumber && !address.phone) {
    address.phone = address.mobileNumber;
}
if (address && address.addressLine && !address.street) {
    address.street = address.addressLine;
}

if (!address) {
    showErrorMessage('Please fill the address');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1200);
    return;
}

        if (!address.fullName || !address.phone || !address.street || !address.city || !address.pincode) {
        showErrorMessage('Please fill the address');
        return;
    }

    if (!/^[0-9]{10}$/.test(address.phone)) {
        showErrorMessage('Please enter a valid 10-digit phone number');
        return;
    }

    if (!/^[0-9]{6}$/.test(address.pincode)) {
        showErrorMessage('Please enter a valid 6-digit pincode');
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 50 : 0;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax;

    const orderId = 'ORD' + Date.now();

    const order = {
        id: orderId,
        userEmail: currentUser.email,
        items: [...cart],
        total: Math.round(total * 100) / 100,
        address: {
            fullName: address.fullName,
            phone: address.phone,
            street: address.street,
            city: address.city,
            state: address.state,
            pincode: address.pincode
        },
        createdAt: new Date().toISOString(),
        status: 'Confirmed'
    };

    let savedOrders = JSON.parse(localStorage.getItem('karviOrders')) || [];
    savedOrders.push(order);
    localStorage.setItem('karviOrders', JSON.stringify(savedOrders));
    orderHistory = savedOrders;

    cart = [];
    saveCart();

    localStorage.setItem('karviLastOrderId', orderId);
    window.location.href = 'success.html';
}

// ========== LOGIN & AUTH FUNCTIONALITY ==========

function handleLogin(event) {
    event.preventDefault();

    const loginForm = document.getElementById('login-form');
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value.trim();

    if (!email || !password) {
        alert('Please fill the email and password');
        return;
    }

    const users = JSON.parse(localStorage.getItem('karviUsers')) || [];
    const matchedUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

    if (!matchedUser) {
        alert('Invalid email or password');
        return;
    }

    saveUser(matchedUser);
    checkLoginStatus();
    showNotification('Login successful!');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 700);
}

function handleSignup(event) {
    event.preventDefault();

    const signupForm = document.getElementById('signup-form');
    const name = signupForm.name.value.trim();
    const email = signupForm.email.value.trim();
    const password = signupForm.password.value.trim();
    const confirmPassword = signupForm.confirmPassword.value.trim();

    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    const users = JSON.parse(localStorage.getItem('karviUsers')) || [];
    const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

    if (emailExists) {
        alert('User already exists. Please login.');
        toggleAuthForm('login');
        return;
    }

    const newUser = {
        id: 'USR-' + Date.now(),
        name: name,
        email: email,
        password: password,
        signupDate: new Date().toLocaleString()
    };

    users.push(newUser);
    localStorage.setItem('karviUsers', JSON.stringify(users));

    saveUser(newUser);
    checkLoginStatus();
    showNotification('Signup successful! Welcome to Karvi Gifts!');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 700);
}

function toggleAuthForm(formType) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginTab = document.getElementById('login-tab');
    const signupTab = document.getElementById('signup-tab');
    
    if (formType === 'login') {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        loginTab.style.color = 'var(--primary-color)';
        signupTab.style.color = 'var(--text-light)';
    } else {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        loginTab.style.color = 'var(--text-light)';
        signupTab.style.color = 'var(--primary-color)';
    }
}

function showUserProfile() {
    const loginPage = document.getElementById('login-page');
    const userProfile = document.getElementById('user-profile');
    
    if (loginPage) loginPage.style.display = 'none';
    if (userProfile) {
        userProfile.style.display = 'block';
        displayOrderHistory();
        loadSavedAddress();
    }
}

function saveAddress(event) {
    event.preventDefault();
    console.log('saveAddress called, currentUser:', currentUser);
    console.log('form fullName:', document.getElementById('address-form').fullName.value);

    if (!currentUser) {
        alert('Please login to save address');
        window.location.href = 'login.html';
        return;
    }

    const addressForm = document.getElementById('address-form');
    const fullName = addressForm.fullName.value.trim();
    const mobileNumber = addressForm.mobileNumber.value.trim();
    const addressLine = addressForm.addressLine.value.trim();
    const city = addressForm.city.value.trim();
    const state = addressForm.state ? addressForm.state.value.trim() : '';
    const pincode = addressForm.pincode.value.trim();

    if (!fullName || !mobileNumber || !addressLine || !city || !state || !pincode) {
    alert('Please fill in all address fields');
    return;
}

console.log('Validation passed!'); 
console.log('fullName:', fullName);
console.log('mobile:', mobileNumber);

    if (!/^[0-9]{10}$/.test(mobileNumber)) {
        alert('Phone number should be 10 digits');
        return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
        alert('Pincode should be 6 digits');
        return;
    }

    const addressData = {
        fullName: fullName,
        phone: mobileNumber,
        street: addressLine,
        city: city,
        state: state,
        pincode: pincode,
        savedDate: new Date().toLocaleString()
    };

    let userAddresses = JSON.parse(localStorage.getItem('karviAddresses')) || {};
    userAddresses[currentUser.email] = addressData;
    localStorage.setItem('karviAddresses', JSON.stringify(userAddresses));
    console.log('Saved addresses:', localStorage.getItem('karviAddresses')); 

    showNotification('Address saved successfully!');
    loadSavedAddress();
}

function loadSavedAddress() {
    const addressForm = document.getElementById('address-form');
    const addressDisplay = document.getElementById('address-display');
    const savedAddressText = document.getElementById('saved-address');

    // ✅ Always fresh load
    currentUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;
    
    if (!currentUser) return;

    let userAddresses = JSON.parse(localStorage.getItem('karviAddresses')) || {};
    const savedAddress = userAddresses[currentUser.email];

    if (savedAddress) {
        addressForm.style.display = 'none';
        addressDisplay.style.display = 'block';
        savedAddressText.innerHTML = `
            <strong>${savedAddress.fullName}</strong><br>
            ${savedAddress.street}<br>
            ${savedAddress.city}, ${savedAddress.state} - ${savedAddress.pincode}<br>
            <strong>Phone:</strong> ${savedAddress.phone}<br>
            <small style="color: var(--text-light);">Saved on: ${savedAddress.savedDate}</small>
            <br><br>
            <button class="btn btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.9rem;" onclick="editAddress()">Edit Address</button>
            <a href="index.html" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.9rem; margin-left: 0.5rem; text-decoration: none; display: inline-block;">Go to Home</a>
        `;
    } else {
        addressForm.style.display = 'block';
        addressDisplay.style.display = 'none';
    }
}

function editAddress() {
    const addressForm = document.getElementById('address-form');
    const addressDisplay = document.getElementById('address-display');

    addressForm.style.display = 'block';
    addressDisplay.style.display = 'none';

    if (currentUser) {
        let userAddresses = JSON.parse(localStorage.getItem('karviAddresses')) || {};
        const savedAddress = userAddresses[currentUser.email];

        if (savedAddress) {
            addressForm.fullName.value = savedAddress.fullName;
            addressForm.mobileNumber.value = savedAddress.phone;
            addressForm.addressLine.value = savedAddress.street;
            addressForm.city.value = savedAddress.city;
            if (addressForm.state) addressForm.state.value = savedAddress.state;
            addressForm.pincode.value = savedAddress.pincode;
        }
    }
}

function displayOrderHistory() {
    const orderHistoryDiv = document.getElementById('order-history');
    if (!orderHistoryDiv) return;
    
    if (!currentUser) {
        orderHistoryDiv.innerHTML = `
            <p style="text-align: center; color: var(--text-light);">
                Please <a href="login.html" style="color: var(--primary-color);">login</a> to view your order history.
            </p>
        `;
        return;
    }
    
    if (orderHistory.length === 0) {
        orderHistoryDiv.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📦</div>
                <h3>No Orders Yet</h3>
                <p>Start shopping to see your order history!</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        return;
    }

    const userOrders = orderHistory
    .filter(order => order.userEmail === currentUser.email)
    .reverse();

if (userOrders.length === 0) {
    orderHistoryDiv.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">📦</div>
            <h3>No Orders Yet</h3>
            <p>Start shopping to see your order history!</p>
            <a href="products.html" class="btn btn-primary">Shop Now</a>
        </div>
    `;
    return;
}

orderHistoryDiv.innerHTML = userOrders.map(order => `

        <div class="order-item">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                    <div class="order-date">Order ID: ${order.id}</div>
                    <div style="font-size: 0.9rem; color: var(--text-light); margin-top: 0.3rem;">
    ${order.date || (order.createdAt ? new Date(order.createdAt).toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }) : 'Date not available')}
</div>
                    <span class="order-status" style="background: ${order.status === 'Delivered' ? '#E8F5E9' : '#FFF3CD'}; color: ${order.status === 'Delivered' ? '#2E7D32' : '#856404'};">${order.status}</span>
                </div>
                <div style="text-align: right; font-size: 1.2rem; font-weight: bold; color: var(--primary-color);">
                    ₹${order.total.toFixed(2)}
                </div>
            </div>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); color: var(--text-light); font-size: 0.9rem;">
                <strong>${order.items.length}</strong> item(s)
                ${order.status === 'Delivered' ? `
                    <div style="margin-top: 1rem;">
                        ${order.items.map(item => `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: #f9f9f9; border-radius: 6px; margin-bottom: 0.5rem;">
                                <div>
                                    <strong>${item.name}</strong><br>
                                    <small style="color: var(--text-light);">Qty: ${item.quantity} × ₹${item.price}</small>
                                </div>
                                ${!item.reviewed ? `<button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.9rem;"onclick="openReviewModal('${order.id}', '${item.productId || item.id.split('-')[0]}', '${item.name}')">Review</button>` : `<span style="color: var(--primary-color); font-weight: 600;">✓ Reviewed</span>`}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                ${order.status === 'Confirmed' ? `
                    <button class="btn btn-primary" style="margin-top: 1rem; padding: 0.6rem 1rem; font-size: 0.85rem; width: 100%;" onclick="markOrderAsDelivered('${order.id}')">Mark as Delivered</button>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// ========== PRODUCT FILTERING ==========

function openReviewModal(orderId, productId, productName) {
    const reviewModal = document.getElementById('review-modal');
    const productInfo = document.getElementById('review-product-info');
    
    if (!reviewModal || !productInfo) return;
    
    productInfo.innerHTML = `
        <strong>📦 Order ID:</strong> ${orderId}<br>
        <strong>📝 Product:</strong> ${productName}
    `;
    
    document.getElementById('review-order-id').value = orderId;
    document.getElementById('review-product-id').value = productId;
    document.getElementById('review-form').reset();
    document.getElementById('review-file-preview').style.display = 'none';
    
    reviewModal.style.display = 'block';
}

function closeReviewModal() {
    const reviewModal = document.getElementById('review-modal');
    if (reviewModal) {
        reviewModal.style.display = 'none';
    }
}

function markOrderAsDelivered(orderId) {
    const orderIndex = orderHistory.findIndex(order => order.id === orderId);
    if (orderIndex > -1) {
        orderHistory[orderIndex].status = 'Delivered';
        orderHistory[orderIndex].deliveryDate = new Date().toLocaleString();
        localStorage.setItem('karviOrders', JSON.stringify(orderHistory));
        displayOrderHistory();
        showNotification('Order marked as delivered! You can now write a review.');
    }
}


function showReviewSuccessMessage() {
    // Create a custom success overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
    `;
    
    const successBox = document.createElement('div');
    successBox.style.cssText = `
        background: white;
        padding: 3rem 2rem;
        border-radius: 15px;
        text-align: center;
        max-width: 400px;
        animation: slideUp 0.4s ease-out;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;
    
    successBox.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
        <h2 style="color: var(--primary-color); margin-bottom: 0.5rem;">Thank You!</h2>
        <p style="color: var(--text-light); margin-bottom: 1.5rem; font-size: 1rem;">
            Thank you for shopping in Karvi Gifts! Your review helps us improve our service.
        </p>
        <button class="btn btn-primary" onclick="document.body.removeChild(document.body.lastChild.parentElement)" style="padding: 0.75rem 2rem;">Continue Shopping</button>
    `;
    
    overlay.appendChild(successBox);
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        if (document.body.contains(overlay)) {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(overlay)) {
                    document.body.removeChild(overlay);
                }
            }, 300);
        }
    }, 3000);
}

// ========== REVIEW FILE PREVIEW ==========

document.addEventListener('change', function(e) {
    if (e.target.id === 'review-file') {
        handleImagePreview(e.target, 'review-file-display', 'review-file-preview');
    }
});

// ========== CLOSE MODAL ON OUTSIDE CLICK ==========

window.onclick = function(event) {
    const reviewModal = document.getElementById('review-modal');
    const previewModal = document.getElementById('preview-modal');
    
    if (event.target === reviewModal) {
        reviewModal.style.display = 'none';
    }
    if (event.target === previewModal) {
        previewModal.style.display = 'none';
    }
}

// ========== STAR RATING INTERACTION ==========

document.addEventListener('DOMContentLoaded', function() {
    // Handle star rating interaction
    const starWrappers = document.querySelectorAll('.star-wrapper');
    const starInputs = document.querySelectorAll('.star-input');
    const container = document.querySelector('.star-rating-container');
    
    if (starWrappers.length > 0) {
        starWrappers.forEach((wrapper, index) => {
            wrapper.addEventListener('click', function() {
                const input = this.querySelector('.star-input');
                if (input) {
                    input.checked = true;
                    updateStarDisplay(index + 1);
                }
            });
            
            wrapper.addEventListener('mouseenter', function() {
                highlightStars(index + 1);
            });
        });
        
        if (container) {
            container.addEventListener('mouseleave', function() {
                const checked = document.querySelector('.star-input:checked');
                if (checked) {
                    const checkedIndex = Array.from(starInputs).indexOf(checked);
                    updateStarDisplay(checkedIndex + 1);
                } else {
                    resetStars();
                }
            });
        }
    }
});

function highlightStars(count) {
    const starLabels = document.querySelectorAll('.star-label');
    starLabels.forEach((label, index) => {
        if (index < count) {
            label.style.opacity = '1';
            label.style.filter = 'grayscale(0%)';
            label.style.transform = 'scale(1.1)';
        } else {
            label.style.opacity = '0.3';
            label.style.filter = 'grayscale(100%)';
            label.style.transform = 'scale(1)';
        }
    });
}

function updateStarDisplay(count) {
    const starLabels = document.querySelectorAll('.star-label');
    starLabels.forEach((label, index) => {
        if (index < count) {
            label.style.opacity = '1';
            label.style.filter = 'grayscale(0%)';
            label.style.transform = 'scale(1.15)';
        } else {
            label.style.opacity = '0.3';
            label.style.filter = 'grayscale(100%)';
            label.style.transform = 'scale(1)';
        }
    });
}

function resetStars() {
    const starLabels = document.querySelectorAll('.star-label');
    starLabels.forEach(label => {
        label.style.opacity = '0.3';
        label.style.filter = 'grayscale(100%)';
        label.style.transform = 'scale(1)';
    });
}

// ========== PRODUCT FILTERING ==========

function filterProductsByCategory(category) {
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.querySelector(`[data-category="${category}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    // Filter products
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function searchProducts(searchTerm) {
    const filtered = productsData.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.shape && p.shape.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.color && p.color.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.brand && p.brand.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    displayProducts(filtered);
}

// ========== QUANTITY CONTROL ==========

function addToCartFromCard(productId, buttonElement) {
    // Click on Add to Cart from product card should always show preview modal
    openPreviewModal(productId);
}


function addPreviewToCart(productId) {
    const product = getProductById(productId);
    if (!product) {
        console.error('Product not found for addPreviewToCart:', productId);
        return;
    }

    const imageInput = document.getElementById('preview-image');
    const imageError = document.getElementById('preview-image-error');
    const messageInput = document.getElementById('preview-message');
    const colorInput = document.getElementById('preview-color');
    const sizeInput = document.getElementById('preview-size');

    if (!imageInput || imageInput.files.length === 0) {
        if (imageError) imageError.style.display = 'block';
        if (imageInput) imageInput.focus();
        return;
    }

    if (imageError) imageError.style.display = 'none';

    const selectedQuantity = 1;
    const selectedColor = colorInput ? colorInput.value : (product.color || (product.colors && product.colors[0]) || null);
    const selectedSize = sizeInput ? sizeInput.value : (product.sizes ? (product.sizes[0] || null) : null);
    const customMessage = messageInput ? messageInput.value.trim() : null;

    const customImageFile = imageInput.files[0];
    const productImage = product.images || product.image || product.img || 'images/placeholder.png';

    let itemName = product.name;
    if (selectedSize) itemName += ` (${selectedSize})`;

    const cartItem = {
        id: `${productId}-${Date.now()}`,
        productId: productId,
        name: itemName,
        category: product.category || 'custom',
        price: product.price || 0,
        emoji: product.emoji || '',
        images: productImage,
        quantity: selectedQuantity,
        size: selectedSize || null,
        color: selectedColor || null,
        customMessage: customMessage || null,
        customImageName: customImageFile.name,
        dateAdded: new Date().toLocaleString()
    };

    cart.push(cartItem);
    saveCart();
    closePreviewModal();

    // Redirect to cart page
    window.location.href = 'cart.html';
}

// ========== EVENT LISTENERS ==========

function initializeEventListeners() {
    // Close modal on escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => modal.style.display = 'none');
        }
    });
    
    // Product image drag and drop
    document.addEventListener('dragover', function(e) {
        e.preventDefault();
    });
    
    document.addEventListener('drop', function(e) {
        e.preventDefault();
        const previewImageInput = document.getElementById('preview-image');
        if (previewImageInput && e.dataTransfer.files) {
            previewImageInput.files = e.dataTransfer.files;
            handleImagePreview(previewImageInput, 'preview-image-display', 'preview-image-container');
        }
    });
    
    // Image preview for modal
    document.addEventListener('change', function(e) {
        if (e.target.id === 'preview-image') {
            handleImagePreview(e.target, 'preview-image-display', 'preview-image-container');
        }
        // Image preview for T-shirt custom image
        if (e.target.id === 'custom-image') {
            handleImagePreview(e.target, 'custom-image-display', 'custom-image-preview-container');
        }
    });
}

// ========== IMAGE PREVIEW HANDLER ==========

function handleImagePreview(fileInput, previewImageId, previewContainerId) {
    if (!fileInput || fileInput.files.length === 0) {
        // Hide preview if no file
        const container = document.getElementById(previewContainerId);
        if (container) {
            container.style.display = 'none';
        }
        return;
    }
    
    const file = fileInput.files[0];
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        fileInput.value = '';
        const container = document.getElementById(previewContainerId);
        if (container) {
            container.style.display = 'none';
        }
        return;
    }
    
    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
        alert('File size should be less than 5MB');
        fileInput.value = '';
        const container = document.getElementById(previewContainerId);
        if (container) {
            container.style.display = 'none';
        }
        return;
    }
    
    // Read the file and display preview
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const previewImage = document.getElementById(previewImageId);
        const previewContainer = document.getElementById(previewContainerId);
        
        if (previewImage && previewContainer) {
            previewImage.src = e.target.result;
            previewContainer.style.display = 'block';
        }
    };
    
    reader.onerror = function() {
        alert('Error reading file');
        fileInput.value = '';
        const container = document.getElementById(previewContainerId);
        if (container) {
            container.style.display = 'none';
        }
    };
    
    reader.readAsDataURL(file);
}

// ========== PAGE LOAD HANDLERS ==========

function initProductsPage() {
    displayProducts();
    
    // Add category filter functionality
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterProductsByCategory(this.dataset.category);
        });
    });
    
    // Size selection for T-shirt
    const sizeButtons = document.querySelectorAll('.size-pill');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            sizeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Default to All category active
    const allButton = document.querySelector('.category-btn[data-category="all"]');
    if (allButton) {
        allButton.classList.add('active');
    }
    
    // Add search functionality
    const searchInput = document.getElementById('product-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchProducts(this.value);
        });
    }
}

function initCartPage() {
    displayCart();
}

function initWishlistPage() {
    displayWishlist();
}

function initLoginPage() {
    if (currentUser) {
        const loginPage = document.getElementById('login-page');
        const userProfile = document.getElementById('user-profile');
        
        if (loginPage) loginPage.style.display = 'none';
        if (userProfile) {
            userProfile.style.display = 'block';
            displayOrderHistory();
            loadSavedAddress();
        }
    }
}


// ========== COUPON FUNCTIONALITY ==========

const validCoupons = {
    'KARVI10': { discount: 10, description: '10% off on your order!' },
    'KARVI20': { discount: 20, description: '20% off on your order!' },
    'WELCOME15': { discount: 15, description: '15% off for new customers!' },
    'GIFT25': { discount: 25, description: '25% off on gifts!' }
};

let appliedCoupon = null;

function applyCoupon() {
    const couponInput = document.getElementById('coupon-input');
    const couponMessage = document.getElementById('coupon-message');
    const discountRow = document.getElementById('coupon-discount-row');
    const discountAmount = document.getElementById('coupon-discount-amount');

    if (!couponInput || !couponInput.value.trim()) {
        couponMessage.style.color = '#e74c3c';
        couponMessage.textContent = '❌ Please enter a coupon code';
        return;
    }

    const code = couponInput.value.trim().toUpperCase();
    const coupon = validCoupons[code];

    if (!coupon) {
        couponMessage.style.color = '#e74c3c';
        couponMessage.textContent = '❌ Invalid coupon code.';
        appliedCoupon = null;
        discountRow.style.display = 'none';
        updateTotalWithDiscount(0);
        return;
    }

    // Valid coupon!
    appliedCoupon = { code: code, ...coupon };
    couponMessage.style.color = 'green';
    couponMessage.textContent = '✅ ' + coupon.description;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountValue = (subtotal * coupon.discount) / 100;

    discountRow.style.display = 'flex';
    discountAmount.textContent = '-₹' + discountValue.toFixed(2) + ' (' + coupon.discount + '%)';

    updateTotalWithDiscount(discountValue);
}

function updateTotalWithDiscount(discountValue) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax - discountValue;

    const totalElement = document.querySelector('.summary-row.total strong:last-child');
    if (totalElement) {
        totalElement.textContent = '₹' + total.toFixed(2);
    }
}

function getCouponDiscount() {
    if (!appliedCoupon) return 0;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return (subtotal * appliedCoupon.discount) / 100;
}
// ========== PRODUCT REVIEWS ==========

function openProductReviews(productId, productName) {
    const modal = document.getElementById('review-modal');
    const title = document.getElementById('product-review-title');
    const reviewList = document.getElementById('review-list');
    const productIdInput = document.getElementById('review-product-id');

    if (!modal) return;

    if (title) title.textContent = productName + ' - Reviews';
    if (productIdInput) productIdInput.value = productId;

    modal.style.display = 'block';

    // 1. INSTANTLY show localStorage reviews first
    const localReviews = JSON.parse(localStorage.getItem('karviReviews')) || [];
    const localFiltered = localReviews
        .filter(function(r) { return String(r.productId) === String(productId); })
        .sort(function(a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });

    if (localFiltered.length > 0) {
        displayReviews(localFiltered, reviewList);
    } else {
        reviewList.innerHTML = '<p style="color:var(--text-light); text-align:center;">Loading reviews...</p>';
    }

    // 2. BACKGROUND la JSONBin fetch — update if more reviews found
    getReviewsFromDB(String(productId))
        .then(function(reviews) {
            if (reviews.length === 0 && localFiltered.length === 0) {
                reviewList.innerHTML = '<div style="text-align:center; padding:1rem; color:var(--text-light);"><div style="font-size:2rem;">📝</div><p>No reviews yet. Be the first!</p></div>';
                return;
            }
            if (reviews.length > 0) {
                displayReviews(reviews, reviewList);
            }
        })
        .catch(function() {
            if (localFiltered.length === 0) {
                reviewList.innerHTML = '<p style="color:var(--text-light);">Unable to load reviews.</p>';
            }
        });
}

function closeReviewModal() {
    const modal = document.getElementById('review-modal');
    if (modal) modal.style.display = 'none';
}
