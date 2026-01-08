console.log("Selamat datang di Dunia Bermain & Belajar!");

// Optional: Add simple interactive effects on the home page if needed
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.game-card');
    cards.forEach((card, index) => {
        // Staggered animation
        card.style.animation = `fadeInDown 0.5s ease forwards ${index * 0.1}s`;
        card.style.opacity = '0'; // Start hidden for animation
    });
});
