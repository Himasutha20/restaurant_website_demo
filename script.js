// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Add to Cart Functionality for Restaurant Menu
    const orderButtons = document.querySelectorAll('.btn-order');
    if (orderButtons) {
        orderButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                // Get item name from the card
                const cardTitle = e.target.closest('.card-body').querySelector('.card-title').innerText;
                alert(`Added ${cardTitle} to your cart! Your authentic South Indian meal awaits in the checkout.`);
            });
        });
    }

    // Room Booking Functionality for Hotel
    const bookButtons = document.querySelectorAll('.btn-book');
    if (bookButtons) {
        bookButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                // Get room name from the card
                const roomTitle = e.target.closest('.card-body').querySelector('.card-title').innerText;
                alert(`Booking process started for ${roomTitle} at Hotel Grand Akkamahadevi. You'll be redirected to secure checkout.`);
            });
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            if (name && email) {
                alert(`Namaskaram, ${name}! Your inquiry has been sent to Hotel Grand Akkamahadevi. We will contact you soon.`);
                contactForm.reset();
            } else {
                alert("Please fill in all required fields.");
            }
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
