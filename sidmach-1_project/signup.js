const searchForm = document.querySelector('.search-form');
const shoppingCart = document.querySelector('.shopping-cart');
const loginForm = document.querySelector('.login-form');
const navbar = document.querySelector('.navbar');

const closeAll = () => {
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
    loginForm.classList.remove('active');
};

document.querySelector('#search-btn').addEventListener('click', () => {
    closeAll();
    searchForm.classList.toggle('active');
});

document.querySelector('#cart-btn').addEventListener('click', () => {
    closeAll();
    shoppingCart.classList.toggle('active');
    updateCartDisplay(); // update cart display
});

document.querySelector('#login-btn').addEventListener('click', () => {
    closeAll();
    loginForm.classList.toggle('active');
});

document.querySelector('#menu-btn').addEventListener('click', () => {
    closeAll();
    navbar.classList.toggle('active');
});

window.addEventListener('scroll', () => {
    closeAll();
});

// --- Shopping Cart  ---

// Function to render cart items and update total in the cart
const updateCartDisplay = () => {
    const cartContainer = document.querySelector('.shopping-cart .cart-items-container');
    const totalElement = document.querySelector('.shopping-cart .total');
    const currentCartItems = getCartItems(); // Get items from cart.js

    cartContainer.innerHTML = ''; // Removes all existing cart items

    if (currentCartItems.length === 0) {
        cartContainer.innerHTML = '<p style="text-align: center; color: var(--light-color); font-size: 1.6rem; padding: 2rem;">Your cart is empty.</p>';
    } else {
        currentCartItems.forEach(item => {
            const itemPrice = parseFloat(item.price);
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

    totalElement.textContent = `total : $${getCartTotal().toFixed(2)}/-`; // Get total from cart.js | The new js file
};

// Function that updates the cart item count 
const updateCartCount = () => {
    const cartCountElement = document.querySelector('.cart-count');
    const totalItems = getCartItemCount(); // Get count from cart.js
    cartCountElement.textContent = totalItems;
    cartCountElement.style.display = totalItems > 0 ? 'block' : 'none';
};

// trash icons in the cart
const cartItemsContainer = document.querySelector('.shopping-cart .cart-items-container');
if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('fa-trash')) {
            const itemId = event.target.closest('.box').getAttribute('data-id');
            removeFromCart(itemId); // Use cart.js | The new js file
            updateCartDisplay();
            updateCartCount();
        }
    });
}

// Add to Cart button 
document.querySelectorAll('.products .box .add-to-cart-btn').forEach(button => {
    button.addEventListener('click', (event) => {
        event.preventDefault();

        const productBox = event.target.closest('.box');
        const productId = productBox.getAttribute('data-id');
        const productName = productBox.getAttribute('data-name');
        const productPrice = productBox.getAttribute('data-price');
        const productImage = productBox.getAttribute('data-image');

        addToCart({ // Use cart.js function
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            price: productPrice
        });

        updateCartDisplay();
        updateCartCount();
        shoppingCart.classList.add('active'); // Opens cart when item is added
    });
});

// Checkout button
document.getElementById('checkMEout').addEventListener('click', (event) => {
    event.preventDefault();
    if (getCartItemCount() > 0) {
        window.location.href = 'checkout.html'; // Redirect to checkout page -- NEW!
    } else {
        window.alert("Your cart is empty. Please add items before checking out.");
    }
});


document.addEventListener('DOMContentLoaded', () => {
    // Ensure cart data is loaded for the header display
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }

    const signupForm = document.getElementById('signup-form');

    if (signupForm) {
        signupForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value.trim();
            const confirmPassword = document.getElementById('confirmPassword').value.trim();

            // Basic client-side validation
            if (!fullName || !email || !password || !confirmPassword) {
                alert('All fields are required.');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            if (password.length < 6) {
                alert('Password must be at least 6 characters long.');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match.');
                return;
            }

            // --- Simulate Registration Process ---
            // In a real application, you would send this data to a server
            // for user registration (e.g., using fetch() API).

            console.log('Attempting registration with:', {
                fullName: fullName,
                email: email,
                password: password // In a real app, never log or send plain password!
            });

            // Simulate a successful registration after a short delay
            setTimeout(() => {
                alert('Registration successful! You can now sign in.');
                // Redirect to the login page after successful registration
                window.location.href = '#';
            }, 1000); // Simulate network delay
        });
    }
});

// --- Newsletter ---
const footerNewsletterInput = document.querySelector('.footer .box_newsletter');
const footerNewsletterBtn = document.querySelector('.footer .box input[type="submit"].btn');

if (footerNewsletterBtn && footerNewsletterInput) {
    footerNewsletterBtn.addEventListener('click', (event) => {
        event.preventDefault();
        const email = footerNewsletterInput.value.trim();
        if (email && email.includes('@') && email.includes('.')) {
            alert(`Thank you for subscribing with: ${email}!`);
            footerNewsletterInput.value = '';
        } else {
            alert('Please enter a valid email address to subscribe.');
        }
    });
}

// Initial calls to set up cart display and count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartDisplay();
    updateCartCount();
});