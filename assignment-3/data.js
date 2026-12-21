// Loads the product list from products.json (Fetch API) and caches it.
let productsPromise = null;

function loadProducts() {
  if (!productsPromise) {
    productsPromise = fetch('products.json').then(res => {
      if (!res.ok) throw new Error('Could not load products (HTTP ' + res.status + ')');
      return res.json();
    });
  }
  return productsPromise;
}
