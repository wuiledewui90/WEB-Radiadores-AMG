// =========================
// 1) CARGA DE DOS JSON
// =========================

let products = [];

Promise.all([
  fetch("stock_carrito_simplificado.json").then(res => res.json()),
  fetch("radiadores.json").then(res => res.json())
])
.then(([kits, radiadores]) => {
    
    // Etiquetamos tipos
    kits = kits.map(p => ({ ...p, tipo: "kit" }));
    radiadores = radiadores.map(p => ({ ...p, tipo: "radiador" }));


    products = [...kits, ...radiadores];

    renderProducts();
})
.catch(err => {
    console.error("ERROR cargando JSON:", err);

    // Fallback por si falla
    products = [
      {
        id: 1,
        nombre: "Kit de Distribución Peugeot 206 / 207 1.4",
        codigo: "97044",
        precio: 142000,
        img: "",
        tipo: "kit"
      },
      {
        id: 2,
        nombre: "VW Polo/ Caddy - Seat Cordobo / Ibiza",
        codigo: "RM3130FA",
        precio: 130000,
        img: "",
        tipo: "radiador"
      }
    ];
    
    renderProducts();
});


// =========================
// 2) ESTADO DEL CARRITO
// =========================

const cart = new Map();

const productListEl = document.getElementById("productList");
const cartBodyEl = document.getElementById("cartBody");
const cartTotalEl = document.getElementById("cartTotal");
const cartItemsCountEl = document.getElementById("cartItemsCount");
const navCartCountEl = document.getElementById("navCartCount");
const cartMiniInfoEl = document.getElementById("cartMiniInfo");

const currencyFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});


// =========================
// 3) FILTROS
// =========================

const filterTipoEl = document.getElementById("filterTipo");
const filterSearchEl = document.getElementById("filterSearch");

const filters = {
  tipo: "all",
  search: ""
};

function getProductTipo(product) {
  // Utilizar el tipo definido por los JSON
  return product.tipo || "kit";
}


// =========================
// 4) RENDER DE PRODUCTOS
// =========================

function renderProducts() {
  productListEl.innerHTML = "";

  const search = filters.search.toLowerCase();
  const tipo = filters.tipo;

  const filtered = products.filter((p) => {
    const pTipo = getProductTipo(p);

    const matchesTipo = tipo === "all" || pTipo === tipo;
    const texto = (p.nombre + " " + p.codigo).toLowerCase();
    const matchesSearch = search === "" || texto.includes(search);

    return matchesTipo && matchesSearch;
  });

  if (filtered.length === 0) {
    productListEl.innerHTML =
      '<div style="padding:0.6rem;font-size:0.8rem;color:#9ca3af;">No se encontraron productos para ese filtro.</div>';
    return;
  }

  filtered.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const tag = document.createElement("span");
    tag.className = "product-tag";
    tag.textContent = p.tipo === "radiador" ? "Radiador AMG" : "kit dist. AMG";
    card.appendChild(tag);

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = p.nombre;
    card.appendChild(name);

    const code = document.createElement("div");
    code.className = "product-code";
    code.textContent = p.codigo ? `Código: ${p.codigo}` : "Sin código";
    card.appendChild(code);

    const priceRow = document.createElement("div");
    priceRow.className = "product-price-row";

    const price = document.createElement("div");
    price.className = "product-price";
    price.textContent = p.precio
      ? currencyFormatter.format(p.precio)
      : "Consultar";

    const credit = document.createElement("div");
    credit.className = "product-credit";
    if (p.precio) {
      const cuota = Math.round(p.precio / 6);
      credit.textContent = `Hasta 6 cuotas aprox. de ${currencyFormatter.format(
        cuota
      )}`;
    } else {
      credit.textContent = "A consultar";
    }

    priceRow.appendChild(price);
    priceRow.appendChild(credit);
    card.appendChild(priceRow);

    const actions = document.createElement("div");
    actions.className = "product-actions";

    const badge = document.createElement("span");
    badge.className = "badge-small";
    badge.textContent =
      p.tipo === "radiador"
        ? "Línea de radiadores"
        : "Distribución · Correas";

    const btnAdd = document.createElement("button");
    btnAdd.className = "btn-add";
    btnAdd.innerHTML = `<span>+ Agregar</span>`;
    btnAdd.addEventListener("click", () => addToCart(p));

    actions.appendChild(badge);
    actions.appendChild(btnAdd);
    card.appendChild(actions);

    productListEl.appendChild(card);
  });
}


// =========================
// EVENTOS DE FILTRO
// =========================

if (filterTipoEl) {
  filterTipoEl.addEventListener("change", () => {
    filters.tipo = filterTipoEl.value;
    renderProducts();
  });
}

if (filterSearchEl) {
  filterSearchEl.addEventListener("input", () => {
    filters.search = filterSearchEl.value.trim();
    renderProducts();
    
  });
}


// =========================
// 5) LÓGICA DE CARRITO
// =========================

function addToCart(product) {
  const existing = cart.get(product.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.set(product.id, { product, qty: 1 });
  }
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.get(id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) cart.delete(id);

  renderCart();
}

function removeFromCart(id) {
  cart.delete(id);
  renderCart();
}

function getCartTotals() {
  let total = 0;
  let items = 0;

  cart.forEach(({ product, qty }) => {
    if (product.precio) total += product.precio * qty;
    items += qty;
  });

  return { total, items };
}

function renderCart() {
  const { total, items } = getCartTotals();

  cartItemsCountEl.textContent = items;
  navCartCountEl.textContent = items;
  cartTotalEl.textContent = currencyFormatter.format(total || 0);

  if (items === 0) {
    cartBodyEl.innerHTML =
      '<div class="cart-empty">Tu carrito está vacío.<br>Agregá un producto.</div>';
    cartMiniInfoEl.textContent = "";
    return;
  }

  cartBodyEl.innerHTML = "";

  cart.forEach(({ product, qty }) => {
    const item = document.createElement("div");
    item.className = "cart-item";

    const left = document.createElement("div");
    left.innerHTML = `
      <div class="cart-item-name">${product.nombre}</div>
      <div class="cart-item-code">${product.codigo ? "Cod: " + product.codigo : ""}</div>
    `;

    const right = document.createElement("div");
    right.className = "cart-item-right";
    right.innerHTML = `
      <div class="cart-item-price">${currencyFormatter.format(product.precio)}</div>
      <div class="cart-item-subtotal">Subtotal: ${currencyFormatter.format(product.precio * qty)}</div>
    `;

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    controls.innerHTML = `
      <div class="qty-controls">
        <button class="qty-btn" onclick="updateQty(${product.id}, -1)">−</button>
        <span class="qty-value">${qty}</span>
        <button class="qty-btn" onclick="updateQty(${product.id}, +1)">+</button>
      </div>
      <button class="btn-remove" onclick="removeFromCart(${product.id})">Quitar del carrito</button>
    `;

    item.appendChild(left);
    item.appendChild(right);
    item.appendChild(controls);

    cartBodyEl.appendChild(item);
  });

  if (total > 0) {
    cartMiniInfoEl.textContent =
      "Comprando directo a fábrica ahorrás hasta " +
      currencyFormatter.format(Math.round(total * 0.08)) +
      " frente a minorista.";
  }
}


// =========================
// 6) CHECKOUT → ENVIAR A WHATSAPP
// =========================

// Reemplazá este número por el tuyo: 54 (país) + código de área + número (sin +, ni 0, ni espacios)
const WHATSAPP_NUMBER = "5493811234567";

const checkoutBtn = document.getElementById("checkoutButton");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    const { total, items } = getCartTotals();

    if (items === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    // Armamos detalle de ítems
    let detalle = "";
    let index = 1;

    cart.forEach(({ product, qty }) => {
      const nombre = product.nombre || "Producto sin nombre";
      const codigo = product.codigo || "s/c";
      const subtotal = product.precio
        ? currencyFormatter.format(product.precio * qty)
        : "Consultar";

      detalle += `${index}) ${nombre}\n   Cod: ${codigo}\n   Cantidad: ${qty}\n   Subtotal: ${subtotal}\n\n`;
      index++;
    });

    const totalTexto = currencyFormatter.format(total);

const numero = "5493865436422"; // Tu número

const mensaje = `Hola, quiero hacer este pedido desde la web de Radiadores AMG:

${detalle}
Total estimado: ${totalTexto}

Por favor confirmen stock y formas de pago. Muchas gracias.`;

const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

window.open(url, "_blank");
  });
}


// =========================
// 7) BOTÓN DEL NAV → SCROLL CARRITO
// =========================

document.getElementById("navCartButton").addEventListener("click", () => {
  document.querySelector(".cart-card").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});
