// Shared cart logic + navbar badge and mini-cart. Loaded on every page.
// Cart item shape: { id, name, price, image, qty }
(function () {
  const KEY = 'dagwood_cart';
  const MAX_QTY = 20;
  let cart = [];
  const listeners = [];

  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) cart = saved;
  } catch (e) { cart = []; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    listeners.forEach(fn => fn());
  }

  function add(product, qty = 1) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + qty);
    } else {
      cart.push({
        id: product.id, name: product.name, price: product.price,
        image: product.image, qty: Math.min(MAX_QTY, qty)
      });
    }
    save();
  }

  function remove(id) {
    cart = cart.filter(item => item.id !== id);
    save();
  }

  function setQty(id, qty) {
    if (qty < 1) return remove(id);
    const item = cart.find(i => i.id === id);
    if (item) { item.qty = Math.min(MAX_QTY, qty); save(); }
  }

  function clear() { cart = []; save(); }

  const items = () => cart.map(i => ({ ...i }));
  const count = () => cart.reduce((sum, i) => sum + i.qty, 0);
  const total = () => cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const onChange = fn => listeners.push(fn);

  window.Cart = { add, remove, setQty, clear, items, count, total, onChange, MAX_QTY };

  // ---------- navbar badge + mini cart ----------
  const cartBtn = document.getElementById('cartBtn');
  const miniCart = document.getElementById('miniCart');
  const cartList = document.getElementById('cartList');
  const cartTotal = document.getElementById('cartTotal');
  const cartBadge = document.getElementById('cartBadge');
  if (!cartBtn || !miniCart) return;

  function renderMini() {
    const list = Cart.items();
    cartBadge.textContent = Cart.count();
    cartList.innerHTML = list.length
      ? list.map(i => `
          <li>
            <span>${i.name} × ${i.qty} - Rs. ${i.price * i.qty}</span>
            <button type="button" class="remove-btn" data-id="${i.id}">Remove</button>
          </li>`).join('')
      : '<li class="empty">Your cart is empty</li>';
    cartTotal.textContent = Cart.total();
  }

  cartList.addEventListener('click', e => {
    const btn = e.target.closest('.remove-btn');
    if (btn) Cart.remove(Number(btn.dataset.id));
  });

  cartBtn.addEventListener('click', e => {
    e.preventDefault();
    miniCart.hidden = !miniCart.hidden;
    cartBtn.setAttribute('aria-expanded', String(!miniCart.hidden));
  });

  document.addEventListener('click', e => {
    if (!miniCart.hidden && !e.target.closest('.cart-wrap')) miniCart.hidden = true;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') miniCart.hidden = true;
  });

  Cart.onChange(renderMini);
  renderMini();
})();
