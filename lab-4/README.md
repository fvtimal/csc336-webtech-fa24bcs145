# Lab 4 — Your First API Endpoint

Stack: Node.js + Express. Data: hardcoded array (6 products).

## Run
```
cd server
npm install
npm start
```
Then open:
- http://localhost:3000/api/products  → raw JSON (status 200)
- http://localhost:3000/              → page that fetches and renders the list

## Files
- `server/server.js` — the server with the single route `GET /api/products`
- `server/package.json`
- `public/index.html` — the page that uses `fetch()` to render the products
