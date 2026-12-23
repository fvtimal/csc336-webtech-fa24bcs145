// Product data now comes from the backend API (MongoDB), not products.json.
let productsPromise = null;

function loadProducts() {
  if (!productsPromise) productsPromise = apiFetch('/api/products');
  return productsPromise;
}

function loadProduct(id) {
  return apiFetch('/api/products/' + id);
}
