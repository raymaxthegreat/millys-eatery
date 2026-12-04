document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const inCat = PRODUCTS.filter(p => p.category === cat);
    const sample = inCat.find(p => p.image) || inCat[0];
    return `
    <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--img:url('${sample.image || ""}')">
      <span class="category-name">${cat}</span>
      <span class="category-count">${inCat.length} dishes</span>
    </a>`;
  }).join("");
});
