// =========================================
// VIAJ JEWELS - MULTI-PAGE CATALOGUE ENGINE
// =========================================

const OWNER_WHATSAPP_NUMBER = "447415925890";
const OWNER_PHONE_DISPLAY = "+44 7826 521947";
const OWNER_PHONE_TEL = "+447826521947";
const OWNER_INSTAGRAM_URL = "https://instagram.com/viajjewels";

// Automatic extension fallback (.jpeg -> .jpg -> .png) so images never break
function handleImgError(imgEl) {
    const tried = imgEl.getAttribute("data-tried") || "";
    const src = imgEl.getAttribute("src");
    if (!tried.includes("jpg") && src.endsWith(".jpeg")) {
        imgEl.setAttribute("data-tried", tried + " jpg");
        imgEl.src = src.replace(/\.jpeg$/i, ".jpg");
    } else if (!tried.includes("jpeg") && src.endsWith(".jpg")) {
        imgEl.setAttribute("data-tried", tried + " jpeg");
        imgEl.src = src.replace(/\.jpg$/i, ".jpeg");
    } else if (!tried.includes("png")) {
        imgEl.setAttribute("data-tried", tried + " png");
        imgEl.src = src.replace(/\.(jpg|jpeg)$/i, ".png");
    }
}

// =========================================
// ALL 81 RENAMED JEWELLERY ITEMS
// =========================================
const PRODUCTS = [
    // --- NECKLACES (29 Items: necklace1–27 + necklace_set + gold-clover-knot-necklaces + gold-knot-necklace) ---
    { code: "VJ-NK-01", category: "necklaces", badge: "Bestseller", title: "Noir Clover Charm Necklace", img: "images/necklace1.jpeg", desc: "Delicate gold-tone chain suspending a classic black four-leaf clover charm." },
    { code: "VJ-NK-02", category: "necklaces", badge: "", title: "Minimalist Onyx Dot Chain", img: "images/necklace2.jpeg", desc: "Fine gold-finish chain centered with a sleek round black stone bezel." },
    { code: "VJ-NK-03", category: "necklaces", badge: "", title: "Silver Clover Crystal Pendant", img: "images/necklace3.jpeg", desc: "Luminous silver-tone chain with a sparkling crystal-inlaid clover motif." },
    { code: "VJ-NK-04", category: "necklaces", badge: "", title: "Dainty Solitaire Drop Chain", img: "images/necklace4.jpeg", desc: "Ultra-fine gold chain featuring a bezel-set solitaire crystal drop." },
    { code: "VJ-NK-05", category: "necklaces", badge: "New Arrival", title: "Open Heart Outline Necklace", img: "images/necklace5.jpeg", desc: "Romantic gold-tone open heart pendant suspended on a delicate link chain." },
    { code: "VJ-NK-06", category: "necklaces", badge: "", title: "Gold V-Chevron Crystal Necklace", img: "images/necklace6.jpeg", desc: "Modern V-shaped bar pendant accented with shimmering micro-stones." },
    { code: "VJ-NK-07", category: "necklaces", badge: "Styled Look", title: "Layered Everyday Gold Chain", img: "images/necklace7.jpeg", desc: "Lightweight gold-finish collarbone chain designed for effortless daily wear." },
    { code: "VJ-NK-08", category: "necklaces", badge: "", title: "Interlocking Love Knot Necklace", img: "images/necklace8.jpeg", desc: "Polished gold-tone intertwined knot centerpiece on a fine cable chain." },
    { code: "VJ-NK-09", category: "necklaces", badge: "Curated Edit", title: "Gold Layered Chains Display", img: "images/necklace9.jpeg", desc: "Assorted gold-tone layered necklaces showcased on velvet display." },
    { code: "VJ-NK-10", category: "necklaces", badge: "", title: "Botanical Leaf Drop Y-Necklace", img: "images/necklace10.jpeg", desc: "Graceful gold-tone lariat necklace detailed with sculpted leaf charms." },
    { code: "VJ-NK-11", category: "necklaces", badge: "", title: "Twin Bar Lariat Gold Necklace", img: "images/necklace11.jpeg", desc: "Contemporary Y-drop chain featuring sleek vertical gold bar accents." },
    { code: "VJ-NK-12", category: "necklaces", badge: "", title: "Round Noir Medallion Necklace", img: "images/necklace12.jpeg", desc: "Gold-rimmed circular black enamel medallion on a fine gold chain." },
    { code: "VJ-NK-13", category: "necklaces", badge: "", title: "Silver Multi-Charm Necklace Line", img: "images/necklace13.jpeg", desc: "Selection of silver-tone crystal and motif pendant necklaces." },
    { code: "VJ-NK-14", category: "necklaces", badge: "", title: "Gold Multi-Charm Necklace Line", img: "images/necklace14.jpeg", desc: "Curated row of dainty gold-tone everyday pendant chains." },
    { code: "VJ-NK-15", category: "necklaces", badge: "Bestseller", title: "Pearl-White Clover Gold Necklace", img: "images/necklace15.jpeg", desc: "Beaded gold-rimmed pearl-white four-leaf clover pendant necklace." },
    { code: "VJ-NK-16", category: "necklaces", badge: "", title: "Golden Heart Frame Pendant", img: "images/necklace16.jpeg", desc: "Sculpted gold heart pendant with a radiant center stone." },
    { code: "VJ-NK-17", category: "necklaces", badge: "", title: "Minimalist Silver Solitaire Chain", img: "images/necklace17.jpeg", desc: "Fine silver-tone chain with a single brilliant-cut crystal drop." },
    { code: "VJ-NK-18", category: "necklaces", badge: "", title: "Evil-Eye Halo Gold Necklace", img: "images/necklace18.jpeg", desc: "Protective circular noir-and-crystal halo medallion on gold chain." },
    { code: "VJ-NK-19", category: "necklaces", badge: "", title: "Silver Pear-Drop Crystal Necklace", img: "images/necklace19.jpeg", desc: "Elegant silver-finish chain suspending a faceted teardrop crystal." },
    { code: "VJ-NK-20", category: "necklaces", badge: "", title: "Oval Pearl Halo Gold Pendant", img: "images/necklace20.jpeg", desc: "Classic oval cabochon pendant framed in warm gold-tone trim." },
    { code: "VJ-NK-21", category: "necklaces", badge: "New Arrival", title: "Emerald Pear-Drop Y-Necklace", img: "images/necklace21.jpeg", desc: "Gold beaded lariat chain accented with green pear-cut drops." },
    { code: "VJ-NK-22", category: "necklaces", badge: "", title: "Dainty Gold Satellite Chain", img: "images/necklace22.jpeg", desc: "Ultra-delicate gold-tone chain with subtle sparkle stations." },
    { code: "VJ-NK-23", category: "necklaces", badge: "", title: "Curved Crystal Bar Necklace", img: "images/necklace23.jpeg", desc: "Fine gold chain centered with a shimmering curved crystal bar." },
    { code: "VJ-NK-24", category: "necklaces", badge: "", title: "Double-Strand Minimalist Necklace", img: "images/necklace24.jpeg", desc: "Pre-layered twin gold chains for effortless neckline styling." },
    { code: "VJ-NK-25", category: "necklaces", badge: "", title: "Silver Y-Drop Lariat Necklace", img: "images/necklace25.jpeg", desc: "Sleek silver-tone drop necklace with vertical crystal bar." },
    { code: "VJ-NK-26", category: "necklaces", badge: "", title: "Gold Bar & Beaded Choker", img: "images/necklace26.jpeg", desc: "Collar-length gold beaded chain with polished bar centerpiece." },
    { code: "VJ-NK-27", category: "necklaces", badge: "", title: "Twisted Herringbone Gold Chain", img: "images/necklace27.jpeg", desc: "Fluid high-shine gold-tone chain designed to lie flat on the collarbone." },
    { code: "VJ-NK-28", category: "necklaces", badge: "Collector Set", title: "Signature Multi-Necklace Display", img: "images/necklace_set.jpeg", desc: "Curated collection of Viaj Jewels gold-tone necklaces on velvet stand." },
    { code: "VJ-NK-29", category: "necklaces", badge: "Layered Pair", title: "Gold Knot & Clover Necklaces", img: "images/gold-clover-knot-necklaces.jpg", desc: "Gold knot pendant chain paired with beaded pearl-white clover necklace." },
    { code: "VJ-NK-30", category: "necklaces", badge: "", title: "Minimalist Gold Twisted Knot", img: "images/gold-knot-necklace.jpg", desc: "Sleek gold-tone chain featuring a smooth twisted knot centerpiece." },

    // --- BANGLES & BRACELETS (19 Items: bangle1-3,5-8 + bracelet1-10 + gold-floral-cuff + gold-daisy-infinity-bracelets) ---
    { code: "VJ-BG-01", category: "bangles-bracelets", badge: "Statement", title: "Wide Ribbed Gold Cuff Bangle", img: "images/bangle1.jpeg", desc: "Bold high-polish wide gold-tone cuff bangle with sleek lines." },
    { code: "VJ-BG-02", category: "bangles-bracelets", badge: "", title: "Noir Stone Hinged Gold Bangle", img: "images/bangle2.jpeg", desc: "Oval gold-tone hinged bangle centered with a black bezel stone." },
    { code: "VJ-BG-03", category: "bangles-bracelets", badge: "", title: "Classic Slim Polished Gold Bangle", img: "images/bangle3.jpeg", desc: "Timeless minimalist oval bangle in luminous gold finish." },
    { code: "VJ-BG-05", category: "bangles-bracelets", badge: "", title: "Gold Bangles & Stack Edit", img: "images/bangle5.jpeg", desc: "Assorted sculpted gold bangles and wrist pieces styled together." },
    { code: "VJ-BG-06", category: "bangles-bracelets", badge: "New Arrival", title: "Interlocking Loop Gold Bangle", img: "images/bangle6.jpeg", desc: "Modern open-work gold bangle featuring sculpted knot loops." },
    { code: "VJ-BG-07", category: "bangles-bracelets", badge: "", title: "Sculpted Contoured Gold Cuff", img: "images/bangle7.jpeg", desc: "Smooth organic wave cuff bangle in warm polished gold tone." },
    { code: "VJ-BG-08", category: "bangles-bracelets", badge: "Royal Edit", title: "Ornate Textured Floral Bangle", img: "images/bangle8.jpeg", desc: "Intricately embossed gold-tone floral statement cuff bangle." },
    { code: "VJ-BG-09", category: "bangles-bracelets", badge: "Statement Cuff", title: "Grooved Petal Gold Floral Cuff", img: "images/gold-floral-cuff.jpg", desc: "Open-style gold cuff crafted with finely grooved petal motifs." },
    { code: "VJ-BR-01", category: "bangles-bracelets", badge: "", title: "Gold Knot Charm Chain Bracelet", img: "images/bracelet1.jpeg", desc: "Delicate gold link bracelet centered with a twisted knot charm." },
    { code: "VJ-BR-02", category: "bangles-bracelets", badge: "", title: "Sleek Oval Clasp Gold Bracelet", img: "images/bracelet2.jpeg", desc: "Minimalist rigid-front gold bracelet with fine chain extension." },
    { code: "VJ-BR-03", category: "bangles-bracelets", badge: "", title: "Dainty Gold Halo Link Bracelet", img: "images/bracelet3.jpeg", desc: "Fine gold-tone chain bracelet with a sparkling round center charm." },
    { code: "VJ-BR-04", category: "bangles-bracelets", badge: "Tray Edit", title: "Gold Bracelets Velvet Showcase", img: "images/bracelet4.jpeg", desc: "Curated tray of dainty gold-tone charm and link bracelets." },
    { code: "VJ-BR-05", category: "bangles-bracelets", badge: "Bestseller", title: "Five-Clover Noir Station Bracelet", img: "images/bracelet5.jpeg", desc: "Gold chain bracelet spaced with five black four-leaf clover stations." },
    { code: "VJ-BR-06", category: "bangles-bracelets", badge: "", title: "Gold Triple Infinity Chain Bracelet", img: "images/bracelet6.jpeg", desc: "Polished gold-tone bracelet featuring triple infinity links." },
    { code: "VJ-BR-07", category: "bangles-bracelets", badge: "", title: "Double-Row Crystal & Link Bracelet", img: "images/bracelet7.jpeg", desc: "Layered-look gold bracelet pairing crystal stations with fine links." },
    { code: "VJ-BR-08", category: "bangles-bracelets", badge: "", title: "Gold Daisy & Solitaire Bracelet", img: "images/bracelet8.jpeg", desc: "Dainty gold chain bracelet with sculpted daisy blossom and crystal." },
    { code: "VJ-BR-09", category: "bangles-bracelets", badge: "", title: "Pearl-White Clover Gold Bracelet", img: "images/bracelet9.jpeg", desc: "Gold-tone bracelet accented with pearl-white clover motifs." },
    { code: "VJ-BR-10", category: "bangles-bracelets", badge: "", title: "Minimalist Gold Bead Bracelet", img: "images/bracelet10.jpeg", desc: "Fine adjustable gold chain bracelet with polished bead accents." },
    { code: "VJ-BR-11", category: "bangles-bracelets", badge: "Duo Pair", title: "Daisy & Infinity Gold Bracelets", img: "images/gold-daisy-infinity-bracelets.jpg", desc: "Pair of gold chain bracelets featuring daisy charm and triple infinity." },

    // --- EARRINGS, STUDS & NOSE PINS (14 Items: stud1-11 + nose1-2 + gold-bow-earrings) ---
    { code: "VJ-ST-01", category: "earrings-nosepins", badge: "Bestseller", title: "Gold Floral Trio Stud Earrings", img: "images/stud1.jpeg", desc: "Sculpted gold-tone blossom studs with warm brushed finish." },
    { code: "VJ-ST-02", category: "earrings-nosepins", badge: "", title: "Mini Gold Motif Stud Collection", img: "images/stud2.jpeg", desc: "Dainty everyday gold-finish stud earrings in delicate silhouettes." },
    { code: "VJ-ST-03", category: "earrings-nosepins", badge: "", title: "Classic Gold Orb & Knot Studs", img: "images/stud3.jpeg", desc: "Polished minimalist gold studs ideal for single or multiple piercings." },
    { code: "VJ-ST-04", category: "earrings-nosepins", badge: "New Arrival", title: "Textured Gold Oval Hoop Studs", img: "images/stud4.jpeg", desc: "Chunky ribbed gold-tone huggie hoop earrings with secure clasp." },
    { code: "VJ-ST-05", category: "earrings-nosepins", badge: "", title: "Gold Petal Dangle Drop Earrings", img: "images/stud5.jpeg", desc: "Artisanal grooved gold floral drop earrings with graceful movement." },
    { code: "VJ-ST-06", category: "earrings-nosepins", badge: "Statement", title: "Geometric Square Gold Hoop Studs", img: "images/stud6.jpeg", desc: "Modern wide-band square-profile gold hoop earrings." },
    { code: "VJ-ST-07", category: "earrings-nosepins", badge: "", title: "Silver Pavé Triangle Crystal Studs", img: "images/stud7.jpeg", desc: "Silver-tone geometric triangle studs encrusted with sparkling crystals." },
    { code: "VJ-ST-08", category: "earrings-nosepins", badge: "", title: "Sculpted Gold Croissant Hoops", img: "images/stud8.jpeg", desc: "Twisted ribbed gold-tone hoop earrings with bold sculptural volume." },
    { code: "VJ-ST-09", category: "earrings-nosepins", badge: "", title: "Slim Polished Gold Wire Hoops", img: "images/stud9.jpeg", desc: "Lightweight classic round gold hoops for effortless daily styling." },
    { code: "VJ-ST-10", category: "earrings-nosepins", badge: "", title: "Gold Butterfly Wing Stud Earrings", img: "images/stud10.jpeg", desc: "Delicate brushed-gold butterfly studs with refined detailing." },
    { code: "VJ-ST-11", category: "earrings-nosepins", badge: "", title: "Folded Gold Ribbon Square Studs", img: "images/stud11.jpeg", desc: "Contemporary pleated gold-tone square stud earrings." },
    { code: "VJ-ST-12", category: "earrings-nosepins", badge: "Bestseller", title: "Gold Ribbon Bow Drop Studs", img: "images/gold-bow-earrings.jpg", desc: "Sculpted gold ribbon bow stud earrings with flowing tail accents." },
    { code: "VJ-NS-01", category: "earrings-nosepins", badge: "Nose Pin", title: "Delicate Crystal Gold Nose Pins", img: "images/nose1.jpeg", desc: "Dainty gold-tone solitaire and floral crystal nose pins." },
    { code: "VJ-NS-02", category: "earrings-nosepins", badge: "Nose Pin", title: "Artisanal Floral & Crescent Nose Pin", img: "images/nose2.jpeg", desc: "Intricately crafted gold-finish nose pin with crystal sparkle." },

    // --- RINGS, SETS & SHOWCASE EDITS (19 Items: ring1-11 + ring_set + set1 + black-butterfly-set + gold-sculpted-rings + tray-showcase-1 & 2) ---
    { code: "VJ-RG-01", category: "rings-sets", badge: "", title: "Polished Gold Tapered Band Ring", img: "images/ring1.jpeg", desc: "Sleek high-shine gold-tone band ring with smooth comfort fit." },
    { code: "VJ-RG-02", category: "rings-sets", badge: "Bestseller", title: "Silver Faceted Crystal Eternity Ring", img: "images/ring2.jpeg", desc: "Full-circle faceted clear crystal band ring with brilliant sparkle." },
    { code: "VJ-RG-03", category: "rings-sets", badge: "Styled Look", title: "Gold Statement Ring Trio", img: "images/ring3.jpeg", desc: "Curated gold-tone rings styled for modern stacking." },
    { code: "VJ-RG-04", category: "rings-sets", badge: "", title: "Minimalist Slim Gold Dome Ring", img: "images/ring4.jpeg", desc: "Classic rounded gold band ring for solo wear or stacking." },
    { code: "VJ-RG-05", category: "rings-sets", badge: "", title: "Two-Tone Groove Band Ring", img: "images/ring5.jpeg", desc: "Architectural grooved band ring in warm gold and metallic contrast." },
    { code: "VJ-RG-06", category: "rings-sets", badge: "", title: "Roman Motif Gold Band Ring", img: "images/ring6.jpeg", desc: "Polished gold-tone band ring featuring engraved geometric accents." },
    { code: "VJ-RG-07", category: "rings-sets", badge: "New Arrival", title: "Oval Crystal Solitaire Halo Ring", img: "images/ring7.jpeg", desc: "Delicate gold band centered with a sparkling oval crystal halo." },
    { code: "VJ-RG-08", category: "rings-sets", badge: "", title: "Wide Brushed Gold Cigar Band", img: "images/ring8.jpeg", desc: "Bold satin-finish wide gold band ring with polished edges." },
    { code: "VJ-RG-09", category: "rings-sets", badge: "Statement", title: "Ribbed Gold Croissant Dome Ring", img: "images/ring9.jpeg", desc: "Sculpted pleated gold dome ring with bold contemporary volume." },
    { code: "VJ-RG-10", category: "rings-sets", badge: "", title: "Crystal-Studded Gold Eternity Band", img: "images/ring10.jpeg", desc: "Gold-tone band ring inset with evenly spaced brilliant crystals." },
    { code: "VJ-RG-11", category: "rings-sets", badge: "Statement", title: "Molten Gold Heart Signet Ring", img: "images/ring11.jpeg", desc: "Textured organic gold heart statement ring with artisanal finish." },
    { code: "VJ-RG-12", category: "rings-sets", badge: "Multi-Ring Set", title: "Curated Gold Stacking Rings Set", img: "images/ring_set.jpeg", desc: "Assorted gold-tone sculptural and textured rings in a coordinated set." },
    { code: "VJ-RG-13", category: "rings-sets", badge: "Duo Pair", title: "Sculpted Gold Wave & Dome Rings", img: "images/gold-sculpted-rings.jpg", desc: "Fluid wave ring paired with a ribbed gold dome statement ring." },
    { code: "VJ-ST-SET1", category: "rings-sets", badge: "Gift Box Set", title: "Viaj Jewels Curated Gold Ensemble", img: "images/set1.jpeg", desc: "Coordinated gold-tone jewellery set presented in luxury display." },
    { code: "VJ-ST-SET2", category: "rings-sets", badge: "Matching Set", title: "Noir Butterfly Necklace & Studs Set", img: "images/black-butterfly-set.jpg", desc: "Silver-tone beaded black butterfly pendant chain with matching studs." },
    { code: "VJ-ST-SET3", category: "rings-sets", badge: "Tray Showcase", title: "Butterfly & Heart Silver Edit", img: "images/tray-showcase-1.jpg", desc: "Curated tray pairing black butterfly and crimson heart sets." },
    { code: "VJ-ST-SET4", category: "rings-sets", badge: "Tray Showcase", title: "Silver Pendants & Studs Showcase", img: "images/tray-showcase-2.jpg", desc: "Full display of silver-tone heart and butterfly pendant sets." }
];

// =========================================
// RENDER CARDS ON HOME OR CATEGORY PAGES
// =========================================
function createProductCardHTML(item) {
    const waText = encodeURIComponent(
        `Hi Viaj Jewels! I'm interested in ordering ${item.title} (Code: ${item.code}).`
    );
    const badgeHTML = item.badge
        ? `<span class="badge ${item.badge.includes('Royal') || item.badge.includes('Set') ? 'badge-royal' : ''}">${item.badge}</span>`
        : "";

    const safeTitle = item.title.replace(/'/g, "\\'");
    const safeDesc = item.desc.replace(/'/g, "\\'");

    return `
        <article class="product-card" data-title="${item.title.toLowerCase()}" data-code="${item.code.toLowerCase()}">
            <div class="product-image">
                ${badgeHTML}
                <img src="${item.img}" alt="${item.title}" loading="lazy" onerror="handleImgError(this)">
                <div class="image-overlay">
                    <button class="quick-view-btn" onclick="openModal('${safeTitle}', '${item.code}', '${item.category}', '${safeDesc}', this.closest('.product-image').querySelector('img').src)">
                        <i class="fas fa-eye"></i> Quick Details
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-meta">
                    <span class="category-label">${formatCategoryName(item.category)}</span>
                    <span class="sku">Code: ${item.code}</span>
                </div>
                <h3>${item.title}</h3>
                <p class="product-desc">${item.desc}</p>
                <div class="order-actions">
                    <a href="https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${waText}" target="_blank" rel="noopener noreferrer" class="action-btn whatsapp">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </a>
                    <a href="${OWNER_INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer" class="action-btn instagram">
                        <i class="fab fa-instagram"></i> DM
                    </a>
                    <a href="tel:${OWNER_PHONE_TEL}" class="action-btn call">
                        <i class="fas fa-phone-alt"></i> Call
                    </a>
                </div>
            </div>
        </article>
    `;
}

function formatCategoryName(cat) {
    const map = {
        "necklaces": "Necklaces",
        "bangles-bracelets": "Bangles & Bracelets",
        "earrings-nosepins": "Earrings & Nose Pins",
        "rings-sets": "Rings & Sets"
    };
    return map[cat] || "Jewellery";
}

// Populate grids automatically on page load
document.addEventListener("DOMContentLoaded", () => {
    // 1. Category pages (grid has data-render-category="...")
    const fullGrid = document.querySelector("[data-render-category]");
    if (fullGrid) {
        const cat = fullGrid.getAttribute("data-render-category");
        const items = PRODUCTS.filter(p => p.category === cat);
        fullGrid.innerHTML = items.map(createProductCardHTML).join("");
        const countEl = document.getElementById("category-total-count");
        if (countEl) countEl.textContent = `${items.length} Designs`;
    }

    // 2. Home page preview grids (each has data-preview-category="..." and data-limit="4")
    document.querySelectorAll("[data-preview-category]").forEach(grid => {
        const cat = grid.getAttribute("data-preview-category");
        const limit = parseInt(grid.getAttribute("data-limit") || "4", 10);
        const items = PRODUCTS.filter(p => p.category === cat).slice(0, limit);
        grid.innerHTML = items.map(createProductCardHTML).join("");
    });

    // 3. Live search input on category pages
    const searchInput = document.getElementById("catalogue-search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const q = e.target.value.trim().toLowerCase();
            document.querySelectorAll(".product-card").forEach(card => {
                const title = card.getAttribute("data-title") || "";
                const code = card.getAttribute("data-code") || "";
                card.style.display = (title.includes(q) || code.includes(q)) ? "" : "none";
            });
        });
    }
});

// =========================================
// MOBILE MENU & QUICK VIEW MODAL
// =========================================
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => navLinks.classList.remove("active"));
    });
}

const modal = document.getElementById("product-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalSku = document.getElementById("modal-sku");
const modalCat = document.getElementById("modal-cat");
const modalDesc = document.getElementById("modal-desc");
const modalWa = document.getElementById("modal-wa");

function openModal(title, sku, category, description, imageUrl) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalSku.textContent = `Code: ${sku}`;
    modalCat.textContent = formatCategoryName(category);
    modalDesc.textContent = description;
    modalImg.src = imageUrl;

    const encodedMessage = encodeURIComponent(
        `Hi Viaj Jewels! I'm interested in ordering ${title} (Code: ${sku}).`
    );
    modalWa.href = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodedMessage}`;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
}

window.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) closeModal();
});