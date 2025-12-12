// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Typing animation for tagline
const tagline = document.getElementById('tagline');
const text = tagline.textContent;
tagline.textContent = '';
let i = 0;
function typeEffect() {
    if (i < text.length) {
        tagline.textContent += text.charAt(i);
        i++;
        setTimeout(typeEffect, 80); // Typing speed
    }
}
typeEffect();
