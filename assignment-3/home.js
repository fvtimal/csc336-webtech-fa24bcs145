// Listing page: render the product grid from products.json.
const grid = document.getElementById('productGrid');
let products = [];

function cardHTML(p) {
  const link = 'product.html?id=' + p.id;
  return `
    <div class="col-12 col-sm-6 col-lg-3">
      <div class="product-card">
        <a href="${link}"><img src="${p.image}" alt="${p.name}"></a>
        <div class="product-info">
          <h5><a href="${link}" class="product-name-link">${p.name}</a></h5>
          <div class="product-price-row">
            <p>Rs. ${p.price}</p>
            <button class="add-btn" type="button" data-id="${p.id}"
                    aria-label="Add ${p.name} to cart">+</button>
          </div>
        </div>
      </div>
    </div>`;
}

function render(list) {
  // group products by category (reduce), keeping the order from the JSON
  const groups = list.reduce((map, p) => {
    if (!map.has(p.category)) map.set(p.category, { label: p.categoryLabel, items: [] });
    map.get(p.category).items.push(p);
    return map;
  }, new Map());

  grid.innerHTML = [...groups.entries()].map(([id, g]) => `
    <section class="menu-category mb-5" id="${id}">
      <h2 class="category-title">${g.label}</h2>
      <div class="row g-4">${g.items.map(cardHTML).join('')}</div>
    </section>`).join('');
}

// one listener for every "+" button, including ones rendered later
grid.addEventListener('click', e => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  const product = products.find(p => p.id === Number(btn.dataset.id));
  if (product) Cart.add(product);
});

loadProducts()
  .then(data => { products = data; render(products); })
  .catch(err => {
    grid.innerHTML = '<p class="status-msg">Sorry, the menu could not be loaded. ' +
      'Open this site through a local server (e.g. VS Code Live Server), not by double-clicking the file.</p>';
    console.warn(err.message);
  });
