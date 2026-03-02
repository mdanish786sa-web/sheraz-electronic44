// Dummy Product Data with varied images for premium aesthetic
const products = [
    // EARBUDS
    {
        id: 1,
        name: "Aura Pods Pro X",
        category: "earbuds",
        price: "Rs. 4,999",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        badge: "New"
    },
    {
        id: 2,
        name: "BassBuds Horizon",
        category: "earbuds",
        price: "Rs. 3,499",
        image: "https://images.unsplash.com/photo-1606220838315-056192d5e927?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        badge: "Hot"
    },
    {
        id: 3,
        name: "Sonic Stealth True Wireless",
        category: "earbuds",
        price: "Rs. 5,999",
        image: "https://images.unsplash.com/photo-1572569533902-135f4f8be9b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        badge: ""
    },
    // HANDSFREE
    {
        id: 4,
        name: "Classic Beats Wired",
        category: "handsfree",
        price: "Rs. 1,299",
        image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        badge: "Sale"
    },
    {
        id: 5,
        name: "Titanium In-Ear Monitor",
        category: "handsfree",
        price: "Rs. 2,499",
        image: "https://images.unsplash.com/photo-1505236273191-1dce886b01e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        badge: ""
    },
    // CHARGERS
    {
        id: 6,
        name: "VoltMax 65W GaN Fast Charger",
        category: "chargers",
        price: "Rs. 3,999",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        badge: "Essential"
    },
    {
        id: 7,
        name: "DualPort Warp Adapter",
        category: "chargers",
        price: "Rs. 2,199",
        image: "https://images.unsplash.com/photo-1615526675159-e248cba0e59a?auto=format&fit=crop&w=600&q=80",
        badge: ""
    }
];

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // 1. Custom Mouse Cursor Implementation
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Add event listeners only for non-touch devices
    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows exactly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Outline follows with a slight delay using animate for smooth effect
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Add hover effect for interactive elements
        const interactibles = document.querySelectorAll('.interactive, a, button, input');

        interactibles.forEach(item => {
            item.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            item.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // 2. Render Products Strategy
    const productGrid = document.getElementById('productGrid');
    const tabBtns = document.querySelectorAll('.tab-btn');

    function renderProducts(categoryFilter = 'all') {
        productGrid.innerHTML = ''; // Clear current

        let filteredProducts = products;
        if (categoryFilter !== 'all') {
            filteredProducts = products.filter(p => p.category === categoryFilter);
        }

        filteredProducts.forEach((product, index) => {
            // Anim delay for staggering
            const delay = index * 0.1;

            const badgeHtml = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';

            const card = document.createElement('div');
            card.className = 'product-card interactive';
            // Use setTimeout to add animate-in class to avoid inline style overrides of :hover
            card.style.opacity = '0';
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';

                // Remove inline transition after it finishes so hover CSS works perfectly
                setTimeout(() => {
                    card.style.transition = '';
                    card.style.transform = '';
                }, 600);
            }, delay * 1000 + 100);

            card.innerHTML = `
                ${badgeHtml}
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">${product.price}</div>
                    <div class="product-actions">
                        <a href="#" class="view-details interactive">View Details</a>
                        <button class="add-to-cart interactive" aria-label="Add to cart">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);

            // Re-bind mouse events to newly created interactive elements
            if (window.matchMedia("(pointer: fine)").matches) {
                card.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                card.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));

                const newInteractives = card.querySelectorAll('.interactive');
                newInteractives.forEach(item => {
                    item.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                    item.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
                });
            }
        });
    }

    // Initial render
    renderProducts();

    // 3. Tab Filtering Logic
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            btn.classList.add('active');

            const target = btn.getAttribute('data-target');
            renderProducts(target);
        });
    });

    // 4. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '15px 5%';
            navbar.style.background = 'rgba(5, 5, 5, 0.9)';
        } else {
            navbar.style.padding = '20px 5%';
            navbar.style.background = 'rgba(10, 10, 10, 0.6)';
        }
    });
});
