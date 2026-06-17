// Modular UI Components

const Components = {
    Navbar: () => `
        <nav class="navbar">
            <div class="nav-brand" data-link="/">Shashank Ecommerce</div>
            <div class="nav-links">
                <a href="/" data-link>Catalog</a>
                <a href="/cart" data-link class="cart-link">
                    Cart <span id="cart-count" class="cart-badge" style="display: none;">0</span>
                </a>
            </div>
        </nav>
    `,

    ProductCard: (product) => `
        <div class="product-card" data-link="/product/${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
            </div>
        </div>
    `,

    CatalogView: (products) => `
        <h1 style="font-size: 2rem; margin-bottom: 1rem;">Featured Products</h1>
        <div class="catalog-grid">
            ${products.map(p => Components.ProductCard(p)).join('')}
        </div>
    `,

    ProductDetailsView: (product) => `
        <a href="/" data-link class="back-btn">&larr; Back to Catalog</a>
        <div class="product-details">
            <div class="details-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="details-info">
                <div class="product-category">${product.category}</div>
                <h1 class="details-title">${product.name}</h1>
                <div class="details-price">$${product.price.toFixed(2)}</div>
                <p class="details-description">${product.description}</p>
                <button class="btn-primary" onclick="window.addToCart(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')">Add to Cart</button>
            </div>
        </div>
    `,

    CartView: (cartItems) => {
        if (cartItems.length === 0) {
            return `
                <div class="cart-empty">
                    <h2>Your cart is empty</h2>
                    <a href="/" data-link class="btn-primary" style="margin-top: 1rem; display: inline-block;">Continue Shopping</a>
                </div>
            `;
        }

        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        return `
            <h1 style="font-size: 2rem; margin-bottom: 2rem;">Your Cart</h1>
            <div class="cart-container">
                <div class="cart-items">
                    ${cartItems.map(item => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                            <div class="cart-item-details">
                                <h3>${item.name}</h3>
                                <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                            </div>
                            <div class="cart-item-total">
                                <p>$${(item.price * item.quantity).toFixed(2)}</p>
                                <button class="btn-remove" onclick="window.removeFromCart(${item.id})">Remove</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="cart-summary">
                    <h2>Order Summary</h2>
                    <div class="summary-row">
                        <span>Subtotal</span>
                        <span>$${total.toFixed(2)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div class="summary-row total-row">
                        <span>Total</span>
                        <span>$${total.toFixed(2)}</span>
                    </div>
                    <button class="btn-primary" style="width: 100%; margin-top: 1rem;" onclick="alert('Checkout functionality coming soon!')">Proceed to Checkout</button>
                </div>
            </div>
        `;
    },

    Loading: () => `<div class="loading">Loading...</div>`,
    
    Error: (msg) => `<div class="error-msg">${msg || 'An error occurred.'}</div>`
};
