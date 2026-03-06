document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled-remove');
            navbar.classList.remove('scrolled');
        }
    });

    // --- Confetti Generation ---
    const confettiContainer = document.getElementById('confetti-container');
    const colors = ['#ff6b9e', '#b088f9', '#ff85b0', '#ffd700', '#00e5ff']; // pink, purple, light pink, gold, cyan

    function createConfetti(amount = 50) {
        for (let i = 0; i < amount; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');

            // Randomize properties
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100 + 'vw';
            const size = Math.random() * 10 + 5 + 'px';
            const duration = Math.random() * 3 + 2 + 's';
            const delay = Math.random() * 1 + 's';

            confetti.style.backgroundColor = color;
            confetti.style.left = left;
            confetti.style.width = size;
            confetti.style.height = size;
            confetti.style.animationDuration = duration;
            confetti.style.animationDelay = delay;

            // Random rotation
            if (Math.random() > 0.5) confetti.style.borderRadius = '0'; // Some rectangles

            confettiContainer.appendChild(confetti);

            // Clean up old confetti to prevent DOM bloat
            setTimeout(() => {
                confetti.remove();
            }, parseInt(duration) * 1000 + parseInt(delay) * 1000);
        }
    }

    // Trigger initial confetti on load
    setTimeout(() => createConfetti(40), 500);

    // --- Button Interactivity ---
    const exploreBtn = document.getElementById('explore-btn');
    exploreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
    });

    const orderNavBtn = document.getElementById('order-nav-btn');
    orderNavBtn.addEventListener('click', () => {
        // Create massive confetti burst
        createConfetti(100);
        // Simulate scroll to action
        document.querySelector('#banner').scrollIntoView({ behavior: 'smooth' });
    });

    // --- Cart functionality (Toast Notification) ---
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const toast = document.getElementById('cart-toast');
    let toastTimeout;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Button animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => this.style.transform = 'scale(1) rotate(90deg)', 150);

            // Small confetti burst at button location
            createConfetti(15);

            // Show Toast
            clearTimeout(toastTimeout);
            toast.classList.add('show');

            // Hide after 3 seconds
            toastTimeout = setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    });
});
