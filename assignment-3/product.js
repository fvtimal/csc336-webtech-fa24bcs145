// Product detail page: load one product from products.json using ?id=
const detail = document.getElementById('productDetail');
const params = new URLSearchParams(location.search);
const wantedId = Number(params.get('id')) || 1;

loadProducts()
  .then(products => {
    const p = products.find(item => item.id === wantedId);
    if (!p) throw new Error('not found');

    document.title = p.name + ' | Dagwood';
    document.getElementById('detailImg').src = p.image;
    document.getElementById('detailImg').alt = p.name;
    document.getElementById('detailCategory').textContent = p.categoryLabel;
    document.getElementById('detailTitle').textContent = p.name;
    document.getElementById('detailPrice').textContent = 'Rs. ' + p.price;
    document.getElementById('detailDesc').textContent = p.description;
    detail.hidden = false;

    const qtyInput = document.getElementById('quantity');
    const feedback = document.getElementById('addFeedback');

    document.getElementById('addDetail').addEventListener('click', () => {
      let qty = parseInt(qtyInput.value, 10);
      if (!Number.isInteger(qty) || qty < 1) qty = 1;
      qty = Math.min(qty, Cart.MAX_QTY);
      qtyInput.value = qty;
      Cart.add(p, qty);
      feedback.textContent = qty + ' × ' + p.name + ' added to your cart.';
    });
  })
  .catch(() => {
    document.getElementById('detailError').hidden = false;
  });
