// Product Data
const products = [
    {
        id: 1,
        name: "Pollos Classic Bucket",
        price: 19.99,
        image: "assets/Pollos Classic Bucket.png",
        description: "12 pieces of our signature golden-fried chicken. A family favorite.",
        detailedDescription: "Experience the taste that brings families together. Our Classic Bucket features 12 pieces of chicken, marinated in our secret blend of herbs and spices for 24 hours, then batter-dipped and fried to perfection. Crispy on the outside, tender and juicy on the inside.",
        ingredients: "Chicken, Wheat Flour, Secret Spice Blend, Vegetable Oil, Salt, Pepper, Love."
    },
    {
        id: 2,
        name: "Spice Curl Fries",
        price: 4.99,
        image: "assets/Spice Curl Fries.png",
        description: "Curly fries seasoned with our secret spice blend.",
        detailedDescription: "Golden, crispy curly fries dusted with our signature Southwestern spice mix. The perfect sidekick to any meal, delivering a kick of flavor in every bite.",
        ingredients: "Potatoes, Vegetable Oil, Paprika, Cumin, Cayenne Pepper, Salt, Garlic Powder."
    },
    {
        id: 3,
        name: "The Heisenberg Sandwich",
        price: 8.99,
        image: "assets/The Heisenberg Sandwich.png",
        description: "Crispy chicken fillet with lettuce, mayo, and blue crystal ... onions.",
        detailedDescription: "A sandwich with a kick. A succulent crispy chicken fillet topped with fresh lettuce, creamy mayonnaise, and a sprinkling of our special 'blue crystal' caramelized onions, all served on a toasted bun. It's dangerously good.",
        ingredients: "Chicken Breast, Bun, Lettuce, Mayonnaise, Blue Onions, Pickles."
    },
    {
        id: 4,
        name: "Pollos Tenders",
        price: 9.99,
        image: "assets/Pollos Tenders.png",
        description: "Boneless tenders, perfect for dipping.",
        detailedDescription: "100% white meat chicken breast tenders, hand-breaded and fried golden brown. Perfect for dipping in one of our signature sauces.",
        ingredients: "Chicken Breast, Breading, Salt, Black Pepper, choice of Dipping Sauce."
    },
    {
        id: 5,
        name: "Family Meal Deal",
        price: 29.99,
        image: "assets/Family Meal Deal.png",
        description: "Bucket, 2 large fries, and 4 biscuits.",
        detailedDescription: "Feed the whole crew! Includes one Classic Bucket (12 pcs), two large orders of Spice Curl Fries, and four fluffy buttermilk biscuits. The ultimate comfort food feast.",
        ingredients: "Chicken, Potatoes, Flour, Butter, Spices, Buttermilk."
    },
    {
        id: 6,
        name: "Soda Fountain",
        price: 1.99,
        image: "assets/Soda Fountain.png",
        description: "Refillable soda cup.",
        detailedDescription: "Quench your thirst with a large, ice-cold fountain drink. Choose from a variety of refreshing options. Infinite refills while dining in!",
        ingredients: "Carbonated Water, High Fructose Corn Syrup, Caramel Color, Natural Flavors."
    },
    {
        id: 7,
        name: "Chicken Wings",
        price: 10.99,
        image: "assets/chicken_wings.png",
        description: "Crispy wings tossed in our signature spice blend.",
        detailedDescription: "Juicy chicken wings, deep-fried until perfectly crispy and tossed in our signature Los Pollos Hermanos spice rub. A spicy, savory treat.",
        ingredients: "Chicken Wings, Chili Powder, Garlic, Onion, Paprika, Salt."
    },
    {
        id: 8,
        name: "Golden Onion Rings",
        price: 5.49,
        image: "assets/Golden Onion Rings.png",
        description: "Thick cut onion rings, batter fried to perfection.",
        detailedDescription: "Thick slices of sweet onion, dipped in our special batter and fried until golden and crunchy. The best way to start your meal.",
        ingredients: "Onions, Flour, Cornmeal, Milk, Eggs, Vegetable Oil, Salt."
    },
    {
        id: 9,
        name: "Spicy Chicken Wrap",
        price: 7.99,
        image: "assets/Spicy Chicken Wrap.png",
        description: "Grilled chicken with spicy mayo in a soft tortilla.",
        detailedDescription: "Tender strips of marinated grilled chicken breast, fresh lettuce, diced tomatoes, and our signature spicy chipotle mayonnaise, all wrapped up in a warm flour tortilla.",
        ingredients: "Chicken Breast, Flour Tortilla, Lettuce, Tomato, Chipotle Mayo, Spices."
    },
    {
        id: 10,
        name: "Classic Caesar Salad",
        price: 8.99,
        image: "assets/Classic Caesar Salad.png",
        description: "Fresh romaine, parmesan, and croutons.",
        detailedDescription: "Crisp romaine lettuce tossed in creamy Caesar dressing, topped with shaved parmesan cheese and crunchy garlic croutons. Add grilled chicken for protein!",
        ingredients: "Romaine Lettuce, Caesar Dressing, Parmesan Cheese, Croutons, Black Pepper."
    },
    {
        id: 11,
        name: "Southwest Corn",
        price: 3.49,
        image: "assets/Southwest Corn.png",
        description: "Grilled corn with chili-lime butter.",
        detailedDescription: "Sweet corn on the cob, grilled to perfection and slathered in our house-made chili-lime butter. A zesty, savory side dish.",
        ingredients: "Corn, Butter, Chili Powder, Lime Juice, Salt."
    },
    {
        id: 12,
        name: "Cinnamon Churros",
        price: 4.99,
        image: "assets/Cinnamon Churros.png",
        description: "Fried pastry dusted with cinnamon sugar.",
        detailedDescription: "Traditional Mexican fried dough pastry, crispy on the outside and soft on the inside, coated in cinnamon sugar. Served with a side of chocolate dipping sauce.",
        ingredients: "Flour, Sugar, Cinnamon, Vegetable Oil, Chocolate Sauce."
    },
    {
        id: 13,
        name: "Jalapeño Poppers",
        price: 5.99,
        image: "assets/Jalapeño Poppers.png",
        description: "Fried jalapeños stuffed with cream cheese.",
        detailedDescription: "Fresh jalapeño peppers stuffed with rich cream cheese, breaded, and deep-fried until golden. The perfect balance of spicy and creamy.",
        ingredients: "Jalapeño Peppers, Cream Cheese, Breadcrumbs, Milk, Eggs, Oil."
    },
    {
        id: 14,
        name: "Spicy Nuggets (10pc)",
        price: 6.49,
        image: "assets/Spicy Nuggets (10pc).png",
        description: "Bite-sized chicken with a fiery kick.",
        detailedDescription: "Ten pieces of our famous bite-sized chicken nuggets, marinated in a fiery blend of peppers and spices. Perfect for snacking on the go.",
        ingredients: "Chicken, Breadcrumbs, Cayenne Pepper, Habanero Powder, Spices."
    },
    {
        id: 15,
        name: "Hermanos Slaw",
        price: 2.99,
        image: "assets/Hermanos Slaw.png",
        description: "Creamy coleslaw with a tangy zest.",
        detailedDescription: "Freshly shredded cabbage and carrots tossed in our secret tangy dressing. Cool, crisp, and refreshing—a perfect contrast to our spicy chicken.",
        ingredients: "Cabbage, Carrots, Mayonnaise, Vinegar, Sugar, Mustard Seed."
    },
    {
        id: 16,
        name: "Signature Iced Tea",
        price: 2.49,
        image: "assets/Signature Iced Tea.png",
        description: "Freshly brewed, sweet or unsweet.",
        detailedDescription: "Our signature blend of black tea, brewed fresh daily. Available sweet or unsweet, served over ice with a lemon wedge.",
        ingredients: "Black Tea, Water, Sugar (optional), Lemon."
    },
    {
        id: 17,
        name: "Pollos Breakfast Burrito",
        price: 5.99,
        image: "assets/Pollos Breakfast Burrito.png",
        description: "Scrambled eggs, sausage, and salsa.",
        detailedDescription: "Start your day right with fluffy scrambled eggs, savory sausage crumbles, melted cheese, and our house-made salsa, all wrapped in a warm flour tortilla.",
        ingredients: "Eggs, Sausage, Cheese, Flour Tortilla, Salsa, Peppers."
    },
    {
        id: 18,
        name: "Homestyle Chicken Pot Pie",
        price: 6.99,
        image: "assets/Homestyle Chicken Pot Pie.png",
        description: "Flaky crust filled with creamy chicken and veggies.",
        detailedDescription: "Comfort food at its finest. Tender chunks of chicken, carrots, peas, and potatoes in a rich, creamy sauce, baked inside a golden, flaky pastry crust.",
        ingredients: "Chicken, Pastry Crust, Carrots, Peas, Potatoes, Cream Sauce."
    },
    {
        id: 19,
        name: "BBQ Pulled Chicken Sandwich",
        price: 7.49,
        image: "assets/BBQ Pulled Chicken Sandwich.png",
        description: "Tender pulled chicken with smoky BBQ sauce.",
        detailedDescription: "Slow-cooked pulled chicken breast tossed in our smoky, sweet, and tangy BBQ sauce, piled high on a toasted brioche bun with pickles.",
        ingredients: "Pulled Chicken, BBQ Sauce, Brioche Bun, Pickles."
    },
    {
        id: 20,
        name: "Zesty Southwest Salad",
        price: 8.49,
        image: "assets/Zesty Southwest Salad.png",
        description: "Greens with corn, black beans, and spicy ranch.",
        detailedDescription: "A vibrant mix of fresh greens, roasted corn, black beans, tortilla strips, and diced tomatoes, served with our signature spicy ranch dressing.",
        ingredients: "Mixed Greens, Corn, Black Beans, Tortilla Strips, Tomatoes, Spicy Ranch."
    },
    {
        id: 21,
        name: "Family Fiesta Pack",
        price: 34.99,
        image: "assets/Family Fiesta Pack.png",
        description: "12 tacos, rice, beans, and chips.",
        detailedDescription: "The perfect party starter! Includes 12 crispy chicken tacos, large sides of Spanish rice and black beans, plus a bag of chips with salsa and queso.",
        ingredients: "Chicken Tacos, Rice, Beans, Tortilla Chips, Salsa, Queso."
    },
    {
        id: 22,
        name: "Warm Apple Pie",
        price: 2.99,
        image: "assets/Warm Apple Pie.png",
        description: "Classic American apple pie slice.",
        detailedDescription: "Sweet, cinnamon-spiced apples baked in a buttery, flaky crust. Served warm, just like Grandma used to make.",
        ingredients: "Apples, Flour, Sugar, Butter, Cinnamon, Nutmeg."
    },

    {
        id: 24,
        name: "Fresh Squeezed Lemonade",
        price: 2.49,
        image: "assets/Fresh Squeezed Lemonade.png",
        description: "Sweet and tart, made nicely.",
        detailedDescription: "Made with real lemons and cane sugar. Identifying the perfect balance of sweet and tart to refresh you on a hot Albuquerque day.",
        ingredients: "Water, Lemon Juice, Cane Sugar, Ice."
    }
];

// ... existing cart state ...

// Audio Logic
const bgMusic = document.getElementById('bg-music');

function playMusic() {
    if (bgMusic) {
        bgMusic.play().catch(error => {
            console.log("Autoplay prevented. Waiting for interaction.");
        });
    }
}

// Try to play immediately
playMusic();

// Add global listener to enable audio on first click if blocked
document.addEventListener('click', () => {
    if (bgMusic && bgMusic.paused) {
        bgMusic.play();
    }
}, { once: true });

// Cart State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total-price');
const cartCountElement = document.querySelector('.cart-count');
const checkoutBtn = document.getElementById('checkout-btn');
const hamburgerBtn = document.getElementById('hamburger-btn');
const sideNav = document.getElementById('side-nav');
const closeNavBtn = document.getElementById('close-nav');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

// Modal Elements
const productModal = document.getElementById('product-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalIngredients = document.getElementById('modal-ingredients');
const modalPrice = document.getElementById('modal-price');
const modalImg = document.getElementById('modal-img');
const modalAddBtn = document.getElementById('modal-add-btn');
const modalCloseBtn = document.getElementById('modal-close-btn');

// Open Product Modal
window.openProductModal = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalTitle.textContent = product.name;
    // Use detailedDescription if available, fallback to short description
    modalDesc.textContent = product.detailedDescription || product.description;

    // Set ingredients
    if (modalIngredients) {
        modalIngredients.textContent = product.ingredients || "Secret Recipe";
    }

    modalPrice.textContent = `$${product.price.toFixed(2)}`;
    modalImg.src = product.image;

    // Set up add to cart button
    modalAddBtn.onclick = () => {
        addToCart(product.id);
        // closeProductModal(); // Removed as per user request to stay on page
    };

    productModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
};

window.closeProductModal = () => {
    productModal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
};

// Modify renderProducts to add click event to card
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/Los_Pollos_Hermanos_logo.png'">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Event Listeners
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', () => {
    closeCart();
    closeNav();
});
if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);

if (hamburgerBtn) hamburgerBtn.addEventListener('click', openNav);
if (closeNavBtn) closeNavBtn.addEventListener('click', closeNav);

const navMenuLink = document.getElementById('nav-menu-link');
if (navMenuLink) {
    navMenuLink.addEventListener('click', () => {
        closeProductModal();
        closeNav(); // Safety measure if side-menu ever has this link
    });
}

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for your order! It will be ready shortly.");
        cart = [];
        updateCartUI();
        closeCart();
    }
});

// Cart Logic
window.addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
    openCart(); // Optional: open cart when item added
};

function updateCartUI() {
    cartCountElement.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <span class="cart-item-title">${item.name}</span>
                <span class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</span>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">&times;</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

window.updateQuantity = (productId, change) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
};

window.removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

function openCart() {
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Navigation Logic
function openNav() {
    sideNav.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeNav() {
    sideNav.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}
