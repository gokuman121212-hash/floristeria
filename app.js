const PRODUCTS = [
    { id: 1, name: "Ramo Imperial 24 Rosas Rojas", category: "rosas", price: 145.00, desc: "Rosas rojas ecuatorianas de tallo largo envueltas en papel coreano mate.", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80" },
    { id: 2, name: "Atardecer de Girasoles", category: "girasoles", price: 95.00, desc: "10 girasoles frescos acompaÃ±ados de follaje de eucalipto aromÃ¡tico.", img: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=700&q=80" },
    { id: 3, name: "Primavera en Tulipanes", category: "tulipanes", price: 160.00, desc: "15 tulipanes holandeses en tonos pastel con lazo de seda natural.", img: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=700&q=80" },
    { id: 4, name: "JardÃ­n Silvestre Mixto", category: "mixtos", price: 115.00, desc: "CombinaciÃ³n orgÃ¡nica de astromelias, rosas spray, margaritas y ruscus.", img: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&q=80" },
    { id: 5, name: "Box Noir Rosas & Ferrero", category: "lujo", price: 190.00, desc: "Caja cilÃ­ndrica rÃ­gida con 18 rosas seleccionadas y bombones gourmet.", img: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=700&q=80" },
    { id: 6, name: "Dulzura Rosada", category: "rosas", price: 120.00, desc: "18 rosas rosadas de botÃ³n grande con envoltura impermeable translÃºcida.", img: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=700&q=80" },
    { id: 7, name: "Sol Radiante & Flores Blancas", category: "girasoles", price: 110.00, desc: "6 girasoles centrales rodeados de gypsophila y eucalipto.", img: "https://images.unsplash.com/photo-1551893665-f843f600794e?auto=format&fit=crop&w=700&q=80" },
    { id: 8, name: "Tulipanes Amarillos & Blancos", category: "tulipanes", price: 155.00, desc: "Ramo minimalista de 12 tulipanes bicolores ideal para celebraciones.", img: "https://images.unsplash.com/photo-1588908933351-eeb8cd4c4521?auto=format&fit=crop&w=700&q=80" },
    { id: 9, name: "ArmonÃ­a BotÃ¡nica", category: "mixtos", price: 130.00, desc: "PeonÃ­as de temporada, claveles pastel y follaje plateado.", img: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&q=80" },
    { id: 10, name: "Cofre Real de Rosas Blancas", category: "lujo", price: 210.00, desc: "Arreglo en caja de terciopelo con 24 rosas blancas y tarjeta lacrada.", img: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=700&q=80" }
];

let cart = JSON.parse(localStorage.getItem("elan_floral_cart")) || [];
let currentCategory = "todos";
let searchQuery = "";

const grid = document.getElementById("products-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const cartBtn = document.getElementById("cart-btn");
const closeCartBtn = document.getElementById("close-cart");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const toast = document.getElementById("toast");

function renderProducts() {
    const filtered = PRODUCTS.filter(p => {
        const matchesCat = currentCategory === "todos" || p.category === currentCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.desc.toLowerCase().includes(searchQuery);
        return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#57534e;">No se encontraron ramos con ese criterio.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <article class="product-card">
            <div class="product-img-wrap">
                <span class="cat-pill">${p.category}</span>
                <img src="${p.img}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-bottom">
                    <span class="price">S/ ${p.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart(${p.id})">Agregar</button>
                </div>
            </div>
        </article>
    `).join("");
}

function addToCart(id) {
    const existing = cart.find(item => item.id === id);
    if (existing) existing.qty += 1;
    else {
        const product = PRODUCTS.find(p => p.id === id);
        cart.push({ ...product, qty: 1 });
    }
    saveAndRenderCart();
    showToast("Ramo agregado al carrito");
}

function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveAndRenderCart();
}

function saveAndRenderCart() {
    localStorage.setItem("elan_floral_cart", JSON.stringify(cart));
    const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
    const totalAmount = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    cartCount.textContent = totalItems;
    cartTotal.textContent = `S/ ${totalAmount.toFixed(2)}`;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color:#57534e; margin-top:2rem;">Tu carrito estÃ¡ vacÃ­o.</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span style="font-size:0.85rem; color:#14532d; font-weight:600;">S/ ${(item.price * item.qty).toFixed(2)}</span>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join("");
}

function toggleCart(open) {
    cartDrawer.classList.toggle("open", open);
    cartOverlay.classList.toggle("hidden", !open);
}

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => toast.classList.add("hidden"), 2200);
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        renderProducts();
    });
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderProducts();
});

cartBtn.addEventListener("click", () => toggleCart(true));
closeCartBtn.addEventListener("click", () => toggleCart(false));
cartOverlay.addEventListener("click", () => toggleCart(false));

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) { showToast("Agrega al menos un ramo primero"); return; }
    const dedication = document.getElementById("dedication-input").value.trim();
    const summary = cart.map(i => `â€¢ ${i.qty}x ${i.name} (S/ ${(i.price * i.qty).toFixed(2)})`).join("\n");
    const total = cart.reduce((sum, i) => sum + (i.price * i.qty), 0).toFixed(2);
    alert(`Â¡Pedido confirmado!\n\nResumen:\n${summary}\n\nTotal: S/ ${total}${dedication ? `\nTarjeta: "${dedication}"` : ""}`);
    cart = [];
    document.getElementById("dedication-input").value = "";
    saveAndRenderCart();
    toggleCart(false);
});

renderProducts();
saveAndRenderCart();

function syncGridColumns() {
    const gridEl = document.getElementById("products-grid");
    if (!gridEl) return;
    if (window.innerWidth <= 768) {
        gridEl.style.setProperty("grid-template-columns", "repeat(2, minmax(0, 1fr))", "important");
        gridEl.style.setProperty("gap", "0.75rem", "important");
    } else {
        gridEl.style.removeProperty("grid-template-columns");
        gridEl.style.removeProperty("gap");
    }
}
window.addEventListener("resize", syncGridColumns);
window.addEventListener("DOMContentLoaded", syncGridColumns);
setTimeout(syncGridColumns, 150);
function applyFloralFavicon() {
    try {
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.beginPath();
        ctx.arc(32, 32, 30, 0, Math.PI * 2);
        ctx.fillStyle = "#14532d";
        ctx.fill();

        const petals = [
            [32, 19],
            [45, 32],
            [32, 45],
            [19, 32]
        ];
        ctx.fillStyle = "#faf8f5";
        for (const [px, py] of petals) {
            ctx.beginPath();
            ctx.arc(px, py, 9, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(32, 32, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#f59e0b";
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
applyFloralFavicon();