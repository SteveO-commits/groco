// Global array to store cart items
let cartItems = [];

// --- Header/Navbar/Form Toggle Functions ---
let searchForm = document.querySelector('.search-form');
let shoppingCart = document.querySelector('.shopping-cart');
let loginForm = document.querySelector('.login-form');
let navbar = document.querySelector('.navbar');

const closeAll = () => {
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
};

document.querySelector('#search-btn').onclick = () => {
    closeAll();
    searchForm.classList.toggle('active');
};

document.querySelector('#cart-btn').onclick = () => {
    closeAll();
    shoppingCart.classList.toggle('active');
};

document.querySelector('#login-btn').onclick = () => {
    closeAll();
    loginForm.classList.toggle('active');
};

document.querySelector('#menu-btn').onclick = () => {
    closeAll();
    navbar.classList.toggle('active');
};

// Close active elements when scrolling (and on initial load if any are active)
window.onscroll = () => {
    closeAll();
};

// --- Shopping Cart Logic ---

// Function to render cart items and update total
const updateCartDisplay = () => {
    console.log("updateCartDisplay called. Current cartItems:", cartItems);
    const cartContainer = document.querySelector('.shopping-cart .cart-items-container');
    const totalElement = document.querySelector('.shopping-cart .total');
    let total = 0;

    // Clear existing cart items
    cartContainer.innerHTML = '';

    if (cartItems.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; color: var(--light-color); font-size: 1.6rem; padding: 2rem;">Your cart is empty.</p>';
    } else {
        cartItems.forEach(item => {
            const itemPrice = parseFloat(item.price); // Ensure price is a number
            const itemTotal = itemPrice * item.quantity;
            total += itemTotal;

            const cartBox = document.createElement('div');
            cartBox.classList.add('box');
            cartBox.setAttribute('data-id', item.id);

            cartBox.innerHTML = `
                <i class="fas fa-trash"></i>
                
                <img src="${item.image}" alt="${item.name}" style="height: 7rem; width: 8rem;">
                <div class="content">
                    <h3>${item.name}</h3>
                    <span class="price">$${itemPrice.toFixed(2)}/-</span>
                    <span class="quantity">qty : ${item.quantity}</span>
                </div>
            `;
            cartContainer.appendChild(cartBox);
        });
    }

    totalElement.textContent = `total : $${total.toFixed(2)}/-`;

    // Re-attach event listeners for trash icons after re-rendering
    document.querySelectorAll('.shopping-cart .box .fa-trash').forEach(trashIcon => {
        trashIcon.onclick = (event) => {
            const itemId = event.target.closest('.box').getAttribute('data-id');
            console.log("Removing item with ID:", itemId);
            cartItems = cartItems.filter(item => item.id !== itemId);
            updateCartDisplay(); // Re-render cart
            updateCartCount(); // Update cart count
        };
    });
};

// Function to update the cart item count display
const updateCartCount = () => {
    console.log("updateCartCount called.");
    const cartCountElement = document.querySelector('.cart-count');
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    cartCountElement.style.display = totalItems > 0 ? 'block' : 'none'; // Show or hide based on count
    console.log("Cart count updated to:", totalItems);
};

// Add to Cart button functionality for the main product page
const mainAddToCartBtn = document.querySelector('.product-info-sidebar .add-to-cart-btn');
const productQuantityInput = document.getElementById('product-quantity'); // Get the quantity input field

if (mainAddToCartBtn && productQuantityInput) { // Ensure both elements exist
    console.log("Main 'Add to Cart' button and quantity input found. Attaching click listener.");
    mainAddToCartBtn.onclick = (event) => {
        event.preventDefault(); // Prevent default button behavior
        console.log("Add to Cart button clicked!");

        // Extract product details from the current product page's elements
        const productInfoSidebar = document.querySelector('.product-info-sidebar');
        const productId = 'product-orange'; // A unique ID for this product
        const productName = productInfoSidebar.querySelector('.product-title').textContent.trim();
        // Ensure price is parsed correctly from the text content
        const productPrice = parseFloat(productInfoSidebar.querySelector('.current-price').textContent.replace('$', ''));
        const productImage = document.querySelector('.main-product-image').src; // Get image from main visual
        
        // Get the quantity from the input field
        let quantityToAdd = parseInt(productQuantityInput.value);
        if (isNaN(quantityToAdd) || quantityToAdd < 1) {
            quantityToAdd = 1; // Default to 1 if invalid or less than 1
            productQuantityInput.value = 1; // Reset input field to 1
        }

        console.log("Extracted product details:", { productId, productName, productPrice, productImage, quantityToAdd });

        const existingItem = cartItems.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantityToAdd; // Add the specified quantity
            console.log("Incremented quantity for existing item:", existingItem);
        } else {
            cartItems.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: quantityToAdd // Add the specified quantity
            });
            console.log("Added new item to cart:", cartItems[cartItems.length - 1]);
        }

        console.log("Cart items after adding:", cartItems);
        updateCartDisplay();
        updateCartCount();
        shoppingCart.classList.add('active'); // Open cart automatically
        console.log("Cart display and count updated. Shopping cart should be active.");
    };
} else {
    console.warn("Main 'Add to Cart' button or quantity input not found on this page.");
}

// Add event listeners for increment/decrement buttons
const decrementBtn = document.querySelector('.quantity-btn.decrement-btn');
const incrementBtn = document.querySelector('.quantity-btn.increment-btn');

if (decrementBtn && incrementBtn && productQuantityInput) {
    decrementBtn.addEventListener('click', () => {
        let currentValue = parseInt(productQuantityInput.value);
        if (isNaN(currentValue)) currentValue = 1; // Handle non-numeric input
        if (currentValue > 1) {
            productQuantityInput.value = currentValue - 1;
        }
    });

    incrementBtn.addEventListener('click', () => {
        let currentValue = parseInt(productQuantityInput.value);
        if (isNaN(currentValue)) currentValue = 0; // Handle non-numeric input
        productQuantityInput.value = currentValue + 1;
    });

    // Also handle direct input to ensure minimum is 1
    productQuantityInput.addEventListener('change', () => {
        let currentValue = parseInt(productQuantityInput.value);
        if (isNaN(currentValue) || currentValue < 1) {
            productQuantityInput.value = 1;
        }
    });
}


// Function to handle checkout
document.getElementById('checkMEout').onclick = (event) => {
    event.preventDefault(); // Prevent default link behavior
    console.log("Checkout button clicked.");

    if (cartItems.length > 0) {
        // Clear cart items
        cartItems = [];
        // Update the cart display
        updateCartDisplay();
        updateCartCount(); // Update the cart count
        window.alert("Thank you for your patronage! Your order has been placed.");
        shoppingCart.classList.remove('active'); // Close cart after checkout
    } else {
        window.alert("Your cart is empty. Please add items before checking out.");
    }
};

// Initial calls to set up cart display and count on page load
// These ensure the cart count is correct and the cart display is empty/populated on page load.
console.log("Page loaded. Initializing cart display and count.");
updateCartDisplay();
updateCartCount();

// Event listener for the "Leave a Review" button
document.querySelector('.leave-review-btn').addEventListener('click', () => {
    alert('Redirecting to review submission form. (Placeholder for review submission functionality.)');
});

// Event listener for the Newsletter signup form
document.querySelector('.newsletter-form').addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent default form submission (page reload)
    const emailInput = document.querySelector('.newsletter-input');
    const email = emailInput.value.trim();

    if (email && email.includes('@') && email.includes('.')) {
        alert(`Thank you for subscribing with: ${email}! You'll receive 25% off your first order.`);
        emailInput.value = ''; // Clear the input field
    } else {
        alert('Please enter a valid email address to subscribe.');
    }
});

// Reviews array (for Fresh Orange)
const reviews = [
    { name: "Alice B.", date: "10/01/23", stars: 5, text: "These oranges are incredibly juicy and sweet! Perfect for breakfast." },
    { name: "Bob C.", date: "09/28/23", stars: 4, text: "Very fresh, a little tart but still delicious." },
    { name: "Charlie D.", date: "09/25/23", stars: 5, text: "My kids love them! Great source of Vitamin C." },
    { name: "Diana E.", date: "09/20/23", stars: 3, text: "Good quality, but some were a bit small." },
    { name: "Eve F.", date: "09/15/23", stars: 5, text: "Always reliably fresh and flavorful. Highly recommend!" },
    { name: "Frank G.", date: "09/10/23", stars: 4, text: "Great for making fresh orange juice." },
    { name: "Grace H.", date: "09/05/23", stars: 5, text: "Arrived quickly and in perfect condition." },
    { name: "Henry I.", date: "09/01/23", stars: 4, text: "Fresh and vibrant, just what I needed." },
    { name: "Ivy J.", date: "08/28/23", stars: 5, text: "The best organic oranges I've found online!" },
    { name: "Jack K.", date: "08/22/23", stars: 3, text: "A bit inconsistent in ripeness, but overall okay." },
    { name: "Karen L.", date: "08/18/23", stars: 5, text: "Fantastic flavor, will be ordering again soon." },
    { name: "Liam M.", date: "08/14/23", stars: 4, text: "Good value for organic produce." },
    { name: "Mia N.", date: "08/10/23", stars: 5, text: "So refreshing, especially on a hot day!" },
    { name: "Noah O.", date: "08/05/23", stars: 4, text: "Excellent quality, very pleased with my purchase." },
    { name: "Olivia P.", date: "08/01/23", stars: 5, text: "Perfect for snacks and cooking. Love them!" }
];

// Number of reviews per page
const reviewsPerPage = 3;

// Function to render reviews based on the current page
function renderReviews(page) {
    const reviewsList = document.querySelector('.reviews-list');
    if (!reviewsList) return; // Exit if element not found

    reviewsList.innerHTML = ''; // Clear existing reviews

    const startIndex = (page - 1) * reviewsPerPage;
    const endIndex = startIndex + reviewsPerPage;
    const currentReviews = reviews.slice(startIndex, endIndex);

    currentReviews.forEach(review => {
        const reviewCard = document.createElement('div');
        reviewCard.classList.add('review-card');
        reviewCard.innerHTML = `
            <div class="review-header">
                <span class="reviewer-name">${review.name}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="stars" style="font-size:24px;">${'★'.repeat(review.stars)}${'☆'.repeat(5 - review.stars)}</div>
            <p class="review-text">"${review.text}"</p>
        `;
        reviewsList.appendChild(reviewCard);
    });
}

// product carousel thing
const productContainer = document.querySelector('.product-grid');
const productPrevBtn = document.getElementById('product-prev-btn');
const productNextBtn = document.getElementById('product-next-btn');

if (productContainer && productPrevBtn && productNextBtn) {
    productNextBtn.addEventListener('click', () => {
        // Calculate scroll amount based on first item's width + gap
        const firstItem = productContainer.querySelector('.related-product-card');
        if (firstItem) {
            const scrollAmount = firstItem.offsetWidth + 15; // Adjust gap as needed
            productContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    });

    productPrevBtn.addEventListener('click', () => {
        const firstItem = productContainer.querySelector('.related-product-card');
        if (firstItem) {
            const scrollAmount = firstItem.offsetWidth + 15; // Adjust gap as needed
            productContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
    });
}

// Initial render (Renders the first page of reviews)
renderReviews(1);

// Event listener for pagination links
const pagination = document.querySelector('.pagination');
if (pagination) {
    pagination.addEventListener('click', (event) => {
        if (event.target.tagName === 'A') {
            event.preventDefault(); // Prevent default link behavior

            const currentActive = document.querySelector('.pagination a.active');
            if (currentActive) {
                currentActive.classList.remove('active');
            }

            // Add 'active' class to the clicked link
            event.target.classList.add('active');

            // Render reviews for the selected page
            const pageNumber = parseInt(event.target.textContent);
            renderReviews(pageNumber);
        }
    });
}