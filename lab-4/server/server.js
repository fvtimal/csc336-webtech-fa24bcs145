// Lab 4 - minimal Express server with exactly one route: GET /api/products
const path = require('path');
const express = require('express');

const app = express();
const PORT = 3000;

// Hardcoded product data (a real database comes in Assignment 4)
const products = [
  { id: 1, name: 'Cocktail (With Fries)', price: 870, category: 'Sandwich with Fries' },
  { id: 2, name: 'Fillet Steak (With Fries)', price: 850, category: 'Sandwich with Fries' },
  { id: 3, name: 'Cheese Lover (With Fries)', price: 850, category: 'Sandwich with Fries' },
  { id: 4, name: 'Large French Fries', price: 500, category: 'Chicken with Fries' },
  { id: 5, name: 'Pepsi', price: 150, category: 'Beverages' },
  { id: 6, name: 'Walnut Chocolate Brownie', price: 399, category: 'Desserts' }
];

// Middleware: allow the page to call the API even if it is opened from
// another origin (e.g. VS Code Live Server on port 5500)
app.use((req, res, next) => {
  res.set('Access-Control-Allow-Origin', '*');
  next();
});

// Middleware: serve the fetching page from ../public (this is static file
// serving, not an API route)
app.use(express.static(path.join(__dirname, '..', 'public')));

// The one and only route
app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
