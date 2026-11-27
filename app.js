const LOGO_SVG_MARK = `<svg viewBox="0 0 64 64" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="32" cy="32" r="30" fill="#881337"/>
  <circle cx="32" cy="32" r="26.5" stroke="#fda4af" stroke-opacity="0.45" stroke-width="1.2"/>
  <path d="M32 15C22.5 15 16 21.8 16 30.5C16 40.5 25.5 47.5 32 49C38.5 47.5 48 40.5 48 30.5C48 21.8 41.5 15 32 15Z" fill="#ffe4e6"/>
  <path d="M32 19.5C25.5 19.5 21 24.2 21 30.2C21 37.2 27.5 42.2 32 43.5C36.5 42.2 43 37.2 43 30.2C43 24.2 38.5 19.5 32 19.5Z" fill="#fda4af"/>
  <path d="M27.5 29.5C27.5 26.2 30 24 32.8 24C35.2 24 37 25.8 37 28.2C37 31.5 33.8 34.5 29.5 35.5C28.2 34 27.5 31.8 27.5 29.5Z" fill="#be123c"/>
  <path d="M31.2 27.5C32.8 27.5 34 28.7 34 30.3C34 32 32.3 33.5 30.2 34" stroke="#fff1f2" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

function renderRoseFavicon() {
    try {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.beginPath();
        ctx.arc(32, 32, 30, 0, Math.PI * 2);
        ctx.fillStyle = "#881337";
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(32, 32, 15, 16.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#ffe4e6";
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(32, 32.5, 10.5, 12, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#fda4af";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(32.5, 30, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = "#be123c";
        ctx.fill();

        let link = document.querySelector("link[rel~='icon']");
        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }
        link.type = "image/png";
        link.href = canvas.toDataURL("image/png");
    } catch (_) {}
}

const CATALOG = [
    { id: 1, name: "Ramo Imperial 24 Rosas Rojas", category: "rosas", price: 145.00, desc: "Rosas rojas de tallo largo con envoltura elegante y follaje fresco.", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80" },
    { id: 2, name: "Atardecer de Girasoles", category: "girasoles", price: 95.00, desc: "Girasoles frescos acompañados de hojas de eucalipto aromático.", img: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=700&q=80" },
    { id: 3, name: "Primavera en Tulipanes", category: "tulipanes", price: 160.00, desc: "Tulipanes en tonos suaves con acabado de cinta satinada.", img: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=700&q=80" },
    { id: 4, name: "Jardín Silvestre Mixto", category: "mixtos", price: 115.00, desc: "Combinación variada de flores de temporada y follaje verde.", img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&q=80" },
    { id: 5, name: "Box Noir Rosas & Bombones", category: "lujo", price: 190.00, desc: "Caja cilíndrica con rosas seleccionadas y detalle dulce.", img: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=80" },
    { id: 6, name: "Dulzura Rosada", category: "rosas", price: 120.00, desc: "Rosas rosadas de botón grande con presentación delicada.", img: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=700&q=80" },
    { id: 7, name: "Sol Radiante & Flores Blancas", category: "girasoles", price: 110.00, desc: "Girasoles luminosos combinados con flores blancas y verde.", img: "https://images.unsplash.com/photo-1551893665-f843f600794e?auto=format&fit=crop&w=700&q=80" },
    { id: 8, name: "Tulipanes Bicolores", category: "tulipanes", price: 155.00, desc: "Ramo estilizado de tulipanes amarillos y blancos.", img: "https://images.unsplash.com/photo-1588908933351-eeb8cd4c4521?auto=format&fit=crop&w=700&q=80" },
    { id: 9, name: "Armonía Botánica", category: "mixtos", price: 130.00, desc: "Flores en tonos pastel y follaje decorativo de estación.", img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&q=80" },
    { id: 10, name: "Cofre Real de Rosas Blancas", category: "lujo", price: 210.00, desc: "Presentación en caja de terciopelo con rosas blancas selectas.", img: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=700&q=80" }
];

const CATEGORY_LABELS = {
    todos: "Todo el Catálogo",
    rosas: "Rosas",
    girasoles: "Girasoles",
    tulipanes: "Tulipanes",
    mixtos: "Mixtos",
    lujo: "Cajas de Lujo"
};

let activeCategory = "todos";
let searchTerm = "";
let sortMode = "featured";

const grid = document.getElementById("products-grid");
const tabs = document.querySelectorAll(".cat-tab");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const counterBadge = document.getElementById("catalog-counter");
const activeCatLabel = document.getElementById("active-category-label");

const modalBackdrop = document.getElementById("modal-backdrop");
const productModal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal");

function applyMobileColumns() {
    if (!grid) return;
    if (window.innerWidth <= 768) {
        grid.style.setProperty("grid-template-columns", "repeat(2, minmax(0, 1fr))", "important");
        grid.style.setProperty("gap", "0.75rem", "important");
    } else {
        grid.style.setProperty("grid-template-columns", "repeat(4, minmax(0, 1fr))", "important");
        grid.style.setProperty("gap", "1.35rem", "important");
    }
}

function getFilteredCatalog() {
    const list = CATALOG.filter(item => {
        const okCat = activeCategory === "todos" || item.category === activeCategory;
        const okSearch = !searchTerm ||
            item.name.toLowerCase().includes(searchTerm) ||
            item.desc.toLowerCase().includes(searchTerm) ||
            item.category.toLowerCase().includes(searchTerm);
        return okCat && okSearch;
    });

    if (sortMode === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortMode === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortMode === "name-asc") return [...list].sort((a, b) => a.name.localeCompare(b.name, "es"));
    return list;
}

function renderCatalog() {
    const items = getFilteredCatalog();
    activeCatLabel.textContent = CATEGORY_LABELS[activeCategory] || "Catálogo";
    counterBadge.textContent = `${items.length} ${items.length === 1 ? "arreglo" : "arreglos"}`;

    if (items.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 2.5rem 0; color: #6b7280;">No se encontraron arreglos para tu búsqueda.</p>`;
        applyMobileColumns();
        return;
    }

    grid.innerHTML = items.map(item => `
        <article class="product-card">
            <div class="product-img-wrap" onclick="openDetail(${item.id})">
                <span class="cat-pill">${CATEGORY_LABELS[item.category] || item.category}</span>
                <img src="${item.img}" alt="${item.name}" loading="lazy">
            </div>
            <div class="product-body">
                <h3 class="product-title">${item.name}</h3>
                <p class="product-desc">${item.desc}</p>
                <div class="product-footer">
                    <span class="product-price">S/ ${item.price.toFixed(2)}</span>
                    <button class="detail-btn" type="button" onclick="openDetail(${item.id})">Ver detalle</button>
                </div>
            </div>
        </article>
    `).join("");

    applyMobileColumns();
}

function openDetail(id) {
    const item = CATALOG.find(p => p.id === id);
    if (!item) return;
    document.getElementById("modal-img").src = item.img;
    document.getElementById("modal-img").alt = item.name;
    document.getElementById("modal-category").textContent = CATEGORY_LABELS[item.category] || item.category;
    document.getElementById("modal-title").textContent = item.name;
    document.getElementById("modal-price").textContent = `S/ ${item.price.toFixed(2)}`;
    document.getElementById("modal-desc").textContent = item.desc;

    modalBackdrop.classList.remove("hidden");
    productModal.classList.remove("hidden");
}

function closeDetail() {
    modalBackdrop.classList.add("hidden");
    productModal.classList.add("hidden");
}

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeCategory = tab.dataset.category;
        renderCatalog();
    });
});

searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    renderCatalog();
});

sortSelect.addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderCatalog();
});

closeModalBtn.addEventListener("click", closeDetail);
modalBackdrop.addEventListener("click", closeDetail);
window.addEventListener("resize", applyMobileColumns);

document.getElementById("header-logo-slot").innerHTML = LOGO_SVG_MARK;
document.getElementById("footer-logo-slot").innerHTML = LOGO_SVG_MARK;
renderRoseFavicon();
renderCatalog();