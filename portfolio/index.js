// Smooth Scroll for buttons
document.querySelector('.journey-btn').addEventListener('click', () => {
    window.scrollBy({
        top: 600,
        behavior: 'smooth'
    });
});

// Simple Console Log to check if loaded (Professional touch)
console.log("Portfolio Loaded Successfully");

// Optional: Add a simple reveal animation on scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const speed = 2;
        const rect = card.getBoundingClientRect();
        if(rect.top < window.innerHeight) {
            card.style.opacity = 1;
            card.style.transform = 'translateY(0)';
        }
    });
});