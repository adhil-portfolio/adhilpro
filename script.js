// Mobile Navigation Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const bentoCards = document.querySelectorAll('.bento-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        bentoCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filterValue === 'all' || category === filterValue) {
                card.style.display = 'flex';
                card.classList.add('visible');
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Subtle Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// Full-Size Image Lightbox (Only for Portfolio Work Cards, excludes Profile Photo)
const lightbox = document.getElementById('image-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxWrapper = document.querySelector('.lightbox-wrapper');

document.querySelectorAll('.bento-card .card-image').forEach(imageBox => {
    imageBox.addEventListener('click', () => {
        const img = imageBox.querySelector('img');
        const titleEl = imageBox.closest('.bento-card').querySelector('h3');
        if (!img) return;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = titleEl ? titleEl.textContent : img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
});

function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
}

// Close on corner X icon click
lightboxClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
});

// Close when clicking outside the image (on the dark backdrop)
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Prevent closing when clicking directly on the image
lightboxWrapper.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
    }
});
