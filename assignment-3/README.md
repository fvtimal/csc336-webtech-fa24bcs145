# Assignment 3 — Making It Interactive

Same reference site as Assignment 2/MIDS (Dagwood — https://dagwood.com.pk/).

## How to run
`fetch()` does not work on `file://` URLs, so serve the folder with a local server:

- VS Code: right-click `index.html` → **Open with Live Server**, or
- Terminal: `python -m http.server 8000` inside this folder, then open http://localhost:8000



## What's implemented
- **Add to Cart** on every product updates the header badge (`cart.js`).
- **cart.html**: change quantity (+/−), remove, clear, running total, all rendered with `map`/`filter`/`reduce` (`cart-page.js`).
- **checkout.html**: regex validation for name, email, phone (03XX-XXXXXXX) and address; invalid input shows an error and blocks submission (`checkout.js`).
- **products.json + Fetch API**: the grid on `index.html` and the details on `product.html?id=N` are rendered from JSON (`data.js`, `home.js`, `product.js`).

## Files
`index.html`, `product.html`, `cart.html`, `checkout.html`, `style.css`, `products.json`,
`data.js`, `cart.js`, `home.js`, `product.js`, `cart-page.js`, `checkout.js`
