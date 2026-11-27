const ELEGANT_LOGO_SVG = `<svg viewBox="0 0 64 64" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="32" cy="32" r="30" fill="#5c6652"/>
  <circle cx="32" cy="32" r="26" stroke="#f5f3ec" stroke-opacity="0.35" stroke-width="1"/>
  <path d="M32 16C25.5 21 23 27.5 25.5 34.5C27.5 40 32 44.5 32 47.5C32 44.5 36.5 40 38.5 34.5C41 27.5 38.5 21 32 16Z" stroke="#f5f3ec" stroke-width="2" fill="none"/>
  <path d="M23 26C19.5 29.5 19.5 35.5 23.5 39.5C26.5 42.5 30.5 44 32 46.5" stroke="#f5f3ec" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <path d="M41 26C44.5 29.5 44.5 35.5 40.5 39.5C37.5 42.5 33.5 44 32 46.5" stroke="#f5f3ec" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <circle cx="32" cy="29" r="2.4" fill="#d9c8a9"/>
</svg>`;

function applyEditorialFavicon() {
    try {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.beginPath();
        ctx.arc(32, 32, 30, 0, Math.PI * 2);
        ctx.fillStyle = "#5c6652";
        ctx.fill();

        ctx.strokeStyle = "#f5f3ec";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(32, 16);
        ctx.quadraticCurveTo(21, 27, 32, 47);
        ctx.quadraticCurveTo(43, 27, 32, 16);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(32, 29, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#d9c8a9";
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
    { id: 1, name: "Ramo Imperial 24 Rosas Rojas", category: "rosas", price: 145.00, today: true, desc: "Rosas rojas de tallo largo envueltas en papel bot\u00e1nico mate con cinta natural.", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80" },
    { id: 2, name: "Base Jard\u00edn Mix Amarillos", category: "girasoles", price: 125.00, today: true, desc: "Girasoles seleccionados y flores amarillas de estaci\u00f3n en presentaci\u00f3n org\u00e1nica.", img: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=700&q=80" },
    { id: 3, name: "Primavera en Tulipanes", category: "tulipanes", price: 160.00, today: false, desc: "Tulipanes holandeses en tonos pastel con acabado artesanal.", img: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=700&q=80" },
    { id: 4, name: "Base Jard\u00edn Mix Rosados", category: "mixtos", price: 135.00, today: true, desc: "Composici\u00f3n arm\u00f3nica de rosas spray, astromelias y follaje fresco.", img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&q=80" },
    { id: 5, name: "Box Noir Rosas & Bombones", category: "lujo", price: 195.00, today: true, desc: "Caja cil\u00edndrica r\u00edgida con rosas seleccionadas y detalle gourmet.", img: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=80" },
    { id: 6, name: "Bouquet de Novia Marfil", category: "novia", price: 220.00, today: false, desc: "Bouquet delicado en tonos blanco marfil y verde eucalipto para ceremonia.", img: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=700&q=80" },
    { id: 7, name: "Dulzura Rosada", category: "rosas", price: 120.00, today: true, desc: "18 rosas rosadas de bot\u00f3n grande con presentaci\u00f3n minimalista.", img: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=700&q=80" },
    { id: 8, name: "Sol Radiante & Eucalipto", category: "girasoles", price: 110.00, today: true, desc: "Girasoles luminosos rodeados de flores blancas silvestres.", img: "https://images.unsplash.com/photo-1551893665-f843f600794e?auto=format&fit=crop&w=700&q=80" },
    { id: 9, name: "Tulipanes Bicolores", category: "tulipanes", price: 155.00, today: false, desc: "Ramo estilizado de tulipanes amarillos y blancos de corte fresco.", img: "https://images.unsplash.com/photo-1588908933351-eeb8cd4c4521?auto=format&fit=crop&w=700&q=80" },
    { id: 10, name: "Armon\u00eda Bot\u00e1nica Pastel", category: "mixtos", price: 140.00, today: true, desc: "Peon\u00edas de temporada, claveles suaves y follaje plateado.", img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&q=80" },
    { id: 11, name: "Cofre Terciopelo Blanco", category: "lujo", price: 210.00, today: true, desc: "Caja de presentaci\u00f3n de lujo con 24 rosas blancas seleccionadas.", img: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=700&q=80" },
    { id: 12, name: "Bouquet Novia Silvestre", category: "novia", price: 205.00, today: false, desc: "Ramo nupcial org\u00e1nico con rosas jard\u00edn y lazo de lino natural.", img: "https://images.unsplash.com/photo-1523694576729-dc99e9c0f9b4?auto=format&fit=crop&w=700&q=80" }
];

const CATEGORY_NAMES = {
    rosas: "Rosas Cl\u00e1sicas",
    girasoles: "Girasoles",
    tulipanes: "Tulipanes",
    mixtos: "Jard\u00edn & Mixtos",
    lujo: "Boxes & Cajas de Lujo",
    novia: "Bouquet de Novia"
};

let selectedCategories = new Set();
let onlyToday = false;
let searchTerm = "";
let sortMode = "featured";

const grid = document.getElementById("products-grid");
const resultsCount = document.getElementById("results-count");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const todayToggle = document.getElementById("today-only-toggle");
const categoryCheckboxes = document.querySelectorAll("#category-checkboxes input[type='checkbox']");
const clearFiltersBtn = document.getElementById("clear-filters-btn");
const mobileFilterToggle = document.getElementById("mobile-filter-toggle");
const filtersSidebar = document.getElementById("filters-sidebar");

const modalBackdrop = document.getElementById("modal-backdrop");
const productModal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal");

function syncResponsiveColumns() {
    if (!grid) return;
    if (window.innerWidth <= 860) {
        grid.style.setProperty("grid-template-columns", "repeat(2, minmax(0, 1fr))", "important");
        grid.style.setProperty("gap", "1rem 0.75rem", "important");
    } else {
        grid.style.setProperty("grid-template-columns", "repeat(3, minmax(0, 1fr))", "important");
        grid.style.setProperty("gap", "1.5rem 1.25rem", "important");
    }
}

function renderCatalog() {
    let list = CATALOG.filter(item => {
        const matchCat = selectedCategories.size === 0 || selectedCategories.has(item.category);
        const matchToday = !onlyToday || item.today;
        const matchSearch = !searchTerm ||
            item.name.toLowerCase().includes(searchTerm) ||
            item.desc.toLowerCase().includes(searchTerm) ||
            (CATEGORY_NAMES[item.category] || "").toLowerCase().includes(searchTerm);
        return matchCat && matchToday && matchSearch;
    });

    if (sortMode === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sortMode === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sortMode === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "es"));

    resultsCount.textContent = `Mostrando ${list.length} de ${CATALOG.length} resultados`;
    clearFiltersBtn.classList.toggle("hidden", selectedCategories.size === 0 && !onlyToday && !searchTerm);

    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 3rem 0; color: #6e6d68;">No hay arreglos que coincidan con los filtros seleccionados.</p>`;
        syncResponsiveColumns();
        return;
    }

    grid.innerHTML = list.map(item => `
        <article class="product-card">
            <div class="card-media" onclick="openDetail(${item.id})">
                ${item.today ? `<span class="today-tag">ENV\u00cdO HOY</span>` : ""}
                <img src="${item.img}" alt="${item.name}" loading="lazy">
            </div>
            <div class="card-meta-row">
                <div class="card-info">
                    <span class="card-kicker">${CATEGORY_NAMES[item.category] || item.category}</span>
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-price">S/${item.price.toFixed(2)}</p>
                </div>
                <button type="button" class="plus-circle-btn" aria-label="Ver ${item.name}" onclick="openDetail(${item.id})">+</button>
            </div>
        </article>
    `).join("");

    syncResponsiveColumns();
}

function openDetail(id) {
    const item = CATALOG.find(p => p.id === id);
    if (!item) return;
    document.getElementById("modal-img").src = item.img;
    document.getElementById("modal-img").alt = item.name;
    document.getElementById("modal-category").textContent = CATEGORY_NAMES[item.category] || item.category;
    document.getElementById("modal-title").textContent = item.name;
    document.getElementById("modal-price").textContent = `S/${item.price.toFixed(2)}`;
    document.getElementById("modal-desc").textContent = item.desc;

    const availBadge = document.getElementById("modal-badge-today");
    availBadge.textContent = item.today ? "Disponible para entrega hoy" : "Pedido bajo reserva (24 h)";

    modalBackdrop.classList.remove("hidden");
    productModal.classList.remove("hidden");
}

function closeDetail() {
    modalBackdrop.classList.add("hidden");
    productModal.classList.add("hidden");
}

categoryCheckboxes.forEach(cb => {
    cb.addEventListener("change", () => {
        if (cb.checked) selectedCategories.add(cb.value);
        else selectedCategories.delete(cb.value);
        renderCatalog();
    });
});

todayToggle.addEventListener("change", () => {
    onlyToday = todayToggle.checked;
    renderCatalog();
});

searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value.toLowerCase().trim();
    renderCatalog();
});

sortSelect.addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderCatalog();
});

clearFiltersBtn.addEventListener("click", () => {
    selectedCategories.clear();
    categoryCheckboxes.forEach(cb => cb.checked = false);
    onlyToday = false;
    todayToggle.checked = false;
    searchTerm = "";
    searchInput.value = "";
    renderCatalog();
});

document.querySelectorAll("[data-quick-cat]").forEach(link => {
    link.addEventListener("click", () => {
        const cat = link.dataset.quickCat;
        selectedCategories.clear();
        selectedCategories.add(cat);
        categoryCheckboxes.forEach(cb => cb.checked = (cb.value === cat));
        renderCatalog();
    });
});

document.querySelectorAll("[data-quick-today]").forEach(link => {
    link.addEventListener("click", () => {
        onlyToday = true;
        todayToggle.checked = true;
        renderCatalog();
    });
});

mobileFilterToggle.addEventListener("click", () => {
    filtersSidebar.classList.toggle("open");
});

closeModalBtn.addEventListener("click", closeDetail);
modalBackdrop.addEventListener("click", closeDetail);
window.addEventListener("resize", syncResponsiveColumns);

document.getElementById("header-logo-slot").innerHTML = ELEGANT_LOGO_SVG;
document.getElementById("footer-logo-slot").innerHTML = ELEGANT_LOGO_SVG;
applyEditorialFavicon();
renderCatalog();