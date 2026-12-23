// cart.html: list items, change quantity, remove, running total.
const content = document.getElementById('cartContent');

function itemHTML(i) {
  return `
    <article class="cart-item">
      <img src="${i.image}" alt="${i.name}">
      <div class="cart-item-info">
        <h2>${i.name}</h2>
        <p>Rs. ${i.price} each</p>
      </div>
      <div class="qty-stepper">
        <button type="button" data-action="dec" data-id="${i.id}" aria-label="Decrease quantity of ${i.name}">−</button>
        <span aria-live="polite">${i.qty}</span>
        <button type="button" data-action="inc" data-id="${i.id}" aria-label="Increase quantity of ${i.name}">+</button>
      </div>
      <p class="line-total">Rs. ${i.price * i.qty}</p>
      <button type="button" class="remove-btn" data-action="remove" data-id="${i.id}">Remove</button>
    </article>`;
}

function render() {
  const items = Cart.items();

  if (items.length === 0) {
    content.innerHTML = `
      <div class="empty-state">
        <p>Your cart is empty.</p>
        <a class="detail-add-btn link-btn" href="index.html#menu">Browse the menu</a>
      </div>`;
    return;
  }

  content.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${items.map(itemHTML).join('')}</div>
      <aside class="cart-summary">
        <h2>Order summary</h2>
        <p class="summary-row"><span>Items</span><span>${Cart.count()}</span></p>
        <p class="summary-row total"><span>Total</span><span>Rs. ${Cart.total()}</span></p>
        <a class="detail-add-btn link-btn" href="checkout.html">Proceed to checkout</a>
        <button type="button" class="clear-btn" data-action="clear">Clear cart</button>
      </aside>
    </div>`;
}

content.addEventListener('click', e => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const item = Cart.items().find(i => i.id === id);

  switch (btn.dataset.action) {
    case 'inc': if (item) Cart.setQty(id, item.qty + 1); break;
    case 'dec': if (item) Cart.setQty(id, item.qty - 1); break;
    case 'remove': Cart.remove(id); break;
    case 'clear': Cart.clear(); break;
  }
});

Cart.onChange(render);
render();
