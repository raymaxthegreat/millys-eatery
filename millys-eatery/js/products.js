const PRODUCTS = [
  { id: 1, name: "Banku", category: "Local Dishes", sizes: [15, 20, 30, 50, 100], hue: 40, featured: true,
    image: "images/banku.jpg", description: "Smooth banku served with fresh pepper sauce and grilled tilapia." },
  { id: 2, name: "Plain Rice", category: "Rice", sizes: [20, 30, 50, 100], hue: 30,
    image: "images/plain_rice.jpg", description: "Steamed white rice with rich stew, salad and egg." },
  { id: 3, name: "Fried Rice", category: "Rice", sizes: [20, 30, 50, 100, 150], hue: 38, featured: true,
    image: "images/fried_rice.jpg", description: "Savoury fried rice with fresh veggies, egg and sausage." },
  { id: 4, name: "Jollof", category: "Rice", sizes: [20, 30, 50, 100, 150], hue: 20, featured: true,
    image: "images/jollof.jpg", description: "Smoky party-style jollof with crisp salad and egg." },
  { id: 5, name: "Palava Sauce", category: "Local Dishes", sizes: [25, 50, 100, 200, 300], hue: 25,
    image: "images/palava.jpg", description: "Hearty palava sauce served with boiled plantain and egg." },
  { id: 6, name: "Indomie", category: "Quick Bites", sizes: [30, 50, 70, 100], hue: 45,
    image: "images/indomie.jpg", description: "Stir-fried noodles with egg, topped with spice and chicken." },
  { id: 7, name: "Fufu & Groundnut Soup", category: "Local Dishes", sizes: [30, 50, 100, 150, 200], hue: 22, featured: true,
    image: "images/fufu.jpg", description: "Soft fufu in warm, rich groundnut soup." },
  { id: 8, name: "Waakye", category: "Rice", sizes: [20, 25, 30], hue: 15,
    image: "images/waakye.jpg", description: "Rice and beans cooked the traditional way, with all the trimmings." },
  { id: 9, name: "Salad", category: "Quick Bites", sizes: [15, 30, 50, 80], hue: 100,
    image: "images/salad.jpg", description: "Fresh lettuce, carrot, tomato and boiled egg with salad cream." },
  { id: 10, name: "Konkonte", category: "Local Dishes", sizes: [15, 20, 30, 50], hue: 28,
    image: "images/konkonte.jpg", description: "Traditional konkonte served in a rich, flavourful soup." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function minPrice(p) { return Math.min(...p.sizes); }
function maxPrice(p) { return Math.max(...p.sizes); }

function formatPrice(n) {
  return "GH₵ " + (Number.isInteger(n) ? n : n.toFixed(2));
}

function priceRange(p) {
  return minPrice(p) === maxPrice(p)
    ? formatPrice(minPrice(p))
    : `GH₵ ${minPrice(p)} – ${maxPrice(p)}`;
}


function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  const options = p.sizes.map(s => `<option value="${s}">${formatPrice(s)}</option>`).join("");
  return `
  <article class="card">
    <div class="card-media">${productMedia(p)}</div>
    <div class="card-body">
      <p class="card-cat">${p.category}</p>
      <h3 class="card-title">${p.name}</h3>
      <p class="card-desc">${p.description}</p>
      <p class="price">${priceRange(p)}</p>
      <div class="card-foot">
        <select class="size" aria-label="Choose portion for ${p.name}">${options}</select>
        <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
      </div>
    </div>
  </article>`;
}
