// cart.js

// Global array to store cart items
let cartItems = [];

// Function to load cart data from localStorage
const loadCartFromLocalStorage = () => {
    const storedCart = localStorage.getItem('grocoCart');
    if (storedCart) {
        try {
            // Attempt to parse the stored JSON string
            cartItems = JSON.parse(storedCart);
        } catch (e) {
            // If parsing fails (e.g., corrupted data), log error and reset cart
            console.error("Error parsing cart from localStorage:", e);
            cartItems = [];
        }
    }
    // Ensure quantities and prices are numbers, even if they were stored as strings
    cartItems.forEach(item => {
        item.quantity = parseInt(item.quantity) || 1; // Default to 1 if invalid
        item.price = parseFloat(item.price) || 0;     // Default to 0 if invalid
    });
};

// Function to save the current cart data to localStorage
const saveCartToLocalStorage = () => {
    localStorage.setItem('grocoCart', JSON.stringify(cartItems));
};

// Public function to get all current cart items
const getCartItems = () => {
    return cartItems;
};

// Public function to add an item to the cart
const addToCart = (item) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
        // If item already exists, increment its quantity
        existingItem.quantity += item.quantity || 1;
    } else {
        // If it's a new item, add it to the cart
        cartItems.push({ ...item, quantity: item.quantity || 1 });
    }
    saveCartToLocalStorage(); // Save changes to localStorage
};

// Public function to remove an item from the cart by its ID
const removeFromCart = (itemId) => {
    cartItems = cartItems.filter(item => item.id !== itemId);
    saveCartToLocalStorage(); // Save changes to localStorage
};

// Public function to update the quantity of a specific item
const updateItemQuantity = (itemId, newQuantity) => {
    const item = cartItems.find(cartItem => cartItem.id === itemId);
    if (item) {
        item.quantity = parseInt(newQuantity);
        if (item.quantity <= 0) {
            // If quantity drops to 0 or less, remove the item
            removeFromCart(itemId);
        }
        saveCartToLocalStorage(); // Save changes to localStorage
    }
};

// Public function to calculate the total price of all items in the cart
const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
};

// Public function to get the total number of items (sum of quantities) in the cart
const getCartItemCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
};

// Public function to clear the entire cart
const clearCart = () => {
    cartItems = [];
    localStorage.removeItem('grocoCart'); // Clear from localStorage as well
};

// Load cart data from localStorage when this script first loads
loadCartFromLocalStorage();