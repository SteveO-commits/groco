document.addEventListener('DOMContentLoaded', () => {
    // --- Cart ---
    // These functions are defined in main.js, which is (must. just trust me) loaded before checkout.js.
    // Called to initialize the cart and its count.
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }

    // --- Checkout Page --
    const orderItemsList = document.querySelector('.order-items-list');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTotal = document.getElementById('summary-total');
    const checkoutForm = document.getElementById('checkout-form');
    const paymentMethodRadios = document.querySelectorAll('input[name="paymentMethod"]');
    const creditCardDetails = document.getElementById('creditCardDetails');

    // Function to render the order summary
    const renderOrderSummary = () => {
        const cart = getCartItems(); // Get cart items from cart.js file
        orderItemsList.innerHTML = ''; // Clear previous items

        if (cart.length === 0) {
            // Displays this message if cart is empty || so the trollers (aka quality assurance) can't come after me
            orderItemsList.innerHTML = '<p style="text-align: center; color: var(--light-color); font-size: 1.6rem; padding: 2rem;"> Your cart is empty. Please add items to proceed. </p>';
            summarySubtotal.textContent = '$0.00';
            summaryShipping.textContent = '$0.00';
            summaryTotal.textContent = '$0.00';
            checkoutForm.querySelector('.place-order-btn').disabled = true; // Disable place order button || so they can't place their order.
            return;
        }

        let subtotal = 0;
        cart.forEach(item => {
            const itemPrice = parseFloat(item.price);
            const itemTotal = itemPrice * item.quantity;
            subtotal += itemTotal;

            const orderItemDiv = document.createElement('div');
            orderItemDiv.classList.add('order-item'); // The items that were formerly in the cart.
            orderItemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="order-item-details">
                    <h4>${item.name}</h4>
                    <span>$${itemPrice.toFixed(2)} x ${item.quantity}</span>
                </div>
                <span class="order-item-price">$${itemTotal.toFixed(2)}</span>
            `;
            orderItemsList.appendChild(orderItemDiv);
        });

        const SHIPPING_COST = 5;
        const TOTAL = subtotal + SHIPPING_COST;

        summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
        summaryShipping.textContent = `$${SHIPPING_COST.toFixed(2)}`;
        summaryTotal.textContent = `$${TOTAL.toFixed(2)}`;
        checkoutForm.querySelector('.place-order-btn').disabled = false; // Enable place order button
    };

    // Function to toggle visibility and required attributes of payment details based on selection
    const togglePaymentDetails = () => {
        const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
        if (selectedMethod === 'creditCard') {
            creditCardDetails.style.display = 'block';
            // Make credit card fields required when visible
            creditCardDetails.querySelectorAll('input').forEach(input => input.setAttribute('required', ''));
        } else {
            creditCardDetails.style.display = 'none';
            // Remove required attribute when hidden
            creditCardDetails.querySelectorAll('input').forEach(input => input.removeAttribute('required'));
        }
    };

    // Add event listeners to payment method radio buttons
    paymentMethodRadios.forEach(radio => {
        radio.addEventListener('change', togglePaymentDetails);
    });

    // Handle form submission for the checkout form
    checkoutForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default browser form submission

        // Basic validation: check if cart is empty
        if (getCartItemCount() === 0) {
            alert("Your cart is empty. Please add items before placing an order.");
            return;
        }

        // Collect all form data
        const formData = new FormData(checkoutForm);
        const orderDetails = {};
        for (let [key, value] of formData.entries()) {
            orderDetails[key] = value;
        }

        // Simulate order processing (in a real app, this would send data to a server)
        console.log("Order Details:", orderDetails);
        console.log("Cart Items:", getCartItems());
        alert(`Order Placed Successfully!\nTotal: $${(getCartTotal() + SHIPPING_COST).toFixed(2)}\nThank you for shopping with Groco!`);

        // Clear the cart after a successful order
        clearCart();
        // Update the header cart display and count immediately
        if (typeof updateCartDisplay === 'function') {
            updateCartDisplay();
        }
        if (typeof updateCartCount === 'function') {
            updateCartCount();
        }

        // Optionally redirect to a confirmation page or the home page
        window.location.href = 'index.html';
    });

    // Initial render:
    renderOrderSummary();    // Populate the order summary with current cart items
    togglePaymentDetails();  // Set initial visibility of payment details
});