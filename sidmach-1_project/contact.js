document.addEventListener('DOMContentLoaded', () => {
    // Ensure cart data is loaded for the header display
    if (typeof updateCartDisplay === 'function') {
        updateCartDisplay();
    }
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }

    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            // Basic client-side validation
            if (!name || !email || !subject || !message) {
                alert('All fields are required.');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // --- Simulate Form Submission Process ---
            console.log('Contact form submitted with:', {
                name: name,
                email: email,
                subject: subject,
                message: message
            });

            // Simulate a successful submission after a short delay
            setTimeout(() => {
                alert('Thank you for your message! We will get back to you shortly.');
                contactForm.reset(); // Clear the form
            }, 1000); // Simulate network delay
        });
    }
});