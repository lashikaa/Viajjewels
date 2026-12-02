// =========================================
// VIAJ JEWELERS - INTERACTIVE CATALOGUE
// =========================================

// 1. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// 2. Category Filter Logic (Necklaces, Earrings, Rings, Bracelets, Combos)
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

function applyFilter(category) {
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-filter') === category);
    });

    productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hide');
        } else {
            card.classList.add('hide');
        }
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');
        applyFilter(filterValue);
    });
});

// Helper for Footer Category Links
function filterFromFooter(category) {
    applyFilter(category);
}

// 3. Quick View Modal Logic
const modal = document.getElementById('product-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalSku = document.getElementById('modal-sku');
const modalCat = document.getElementById('modal-cat');
const modalDesc = document.getElementById('modal-desc');
const modalWa = document.getElementById('modal-wa');

// Replace this with your actual WhatsApp number (international format without +)
const OWNER_WHATSAPP_NUMBER = "447000000000";

function openModal(title, sku, category, description, imageUrl) {
    modalTitle.textContent = title;
    modalSku.textContent = `Code: ${sku}`;
    modalCat.textContent = category;
    modalDesc.textContent = description;
    modalImg.src = imageUrl;

    const encodedMessage = encodeURIComponent(
        `Hi! I'm interested in ordering the ${title} (Code: ${sku}) from Viaj Jewelers.`
    );
    modalWa.href = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodedMessage}`;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

// Close modal when clicking outside content box
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
    }
});
