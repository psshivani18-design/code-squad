// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Cart functionality 
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
const addToCartBtns = document.querySelectorAll('.add-to-cart');

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        cartCountEl.textContent = cartCount;
        btn.textContent = '✓ Added!';
        setTimeout(() => {
            btn.textContent = 'Add to Cart';
        }, 2000);
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact form submission
function handleSubmit(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// Newsletter subscription
document.querySelector('.newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const input = this.querySelector('input');
    alert('Thank you for subscribing!');
    input.value = '';
});