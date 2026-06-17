// Main Application Entry

// Cart State Management
window.cart = JSON.parse(localStorage.getItem('cart')) || [];

window.updateCartBadge = () => {
    const badge = document.getElementById('cart-count');
    if (badge) {
        const totalItems = window.cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
};

window.addToCart = (id, name, price, image) => {
    const existing = window.cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        window.cart.push({ id, name, price, image, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(window.cart));
    window.updateCartBadge();
    alert(`${name} added to cart!`);
};

window.removeFromCart = (id) => {
    window.cart = window.cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(window.cart));
    window.updateCartBadge();
    // Re-render cart if we are on the cart page
    if (window.location.pathname === '/cart' && window.__router) {
        window.__router.handleRoute();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Inject Navbar
    document.getElementById('navbar-container').innerHTML = Components.Navbar();
    window.updateCartBadge();

    // Define Routes and View Handlers
    const routes = [
        {
            path: '/',
            view: async () => {
                const res = await fetch('/api/products');
                if (!res.ok) throw new Error('Network response was not ok');
                const products = await res.json();
                return Components.CatalogView(products);
            }
        },
        {
            path: '/product/:id',
            view: async (params) => {
                const res = await fetch(`/api/products/${params.id}`);
                if (!res.ok) throw new Error('Product not found');
                const product = await res.json();
                return Components.ProductDetailsView(product);
            }
        },
        {
            path: '/cart',
            view: async () => {
                return Components.CartView(window.cart);
            }
        }
    ];

    // Initialize Router
    window.__router = new Router(routes);
    
    // Initial route load
    window.__router.handleRoute();
});
