const CART_KEY = "millys-eatery-cart";

const Cart = {
  items() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch { return {}; }
  },
  save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  },
  add(id, price) {
    const items = this.items();
    const key = `${id}:${price}`;
    items[key] = (items[key] || 0) + 1;
    this.save(items);
  },
  setQty(key, qty) {
    const items = this.items();
    if (qty <= 0) delete items[key];
    else items[key] = qty;
    this.save(items);
  },
  count() {
    return Object.values(this.items()).reduce((a, b) => a + b, 0);
  },
};

function renderCart() {
  const items = Cart.items();
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = Cart.count();
  });

  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!list) return;

  const entries = Object.entries(items)
    .map(([key, qty]) => {
      const [id, price] = key.split(":");
      return { key, qty, price: Number(price), product: PRODUCTS.find(p => p.id === Number(id)) };
    })
    .filter(e => e.product && e.product.sizes.includes(e.price));

  if (entries.length === 0) {
    list.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
    totalEl.textContent = formatPrice(0);
    return;
  }

  list.innerHTML = entries.map(({ key, qty, price, product: p }) => `
    <li class="cart-item">
      <div class="cart-thumb">${productMedia(p)}</div>
      <div class="cart-info">
        <strong>${p.name}</strong>
        <span>${formatPrice(price)} portion</span>
      </div>
      <div class="qty">
        <button aria-label="Decrease" data-qty="${key}" data-delta="-1">−</button>
        <span>${qty}</span>
        <button aria-label="Increase" data-qty="${key}" data-delta="1">+</button>
      </div>
    </li>`).join("");

  const total = entries.reduce((sum, e) => sum + e.price * e.qty, 0);
  totalEl.textContent = formatPrice(total);
}

function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2200);
}

document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = PRODUCTS.find(p => p.id === Number(add.dataset.add));
    const select = add.closest(".card").querySelector(".size");
    const price = Number(select.value);
    Cart.add(p.id, price);
    toast(`${p.name} (${formatPrice(price)}) added`);
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const key = qtyBtn.dataset.qty;
    const current = Cart.items()[key] || 0;
    Cart.setQty(key, current + Number(qtyBtn.dataset.delta));
    return;
  }

  if (e.target.closest("[data-cart-open]")) openCart(true);
  if (e.target.closest("[data-cart-close]")) openCart(false);

  if (e.target.closest("[data-clear]")) {
    localStorage.removeItem(CART_KEY);
    renderCart();
    toast("Cart cleared");
  }

  if (e.target.closest(".nav-toggle")) {
    document.querySelector(".nav-links").classList.toggle("open");
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") openCart(false);
});

function openCart(open) {
  document.body.classList.toggle("cart-open", open);
  document.getElementById("cart").setAttribute("aria-hidden", String(!open));
}


window.addEventListener("storage", e => { if (e.key === CART_KEY) renderCart(); });

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
