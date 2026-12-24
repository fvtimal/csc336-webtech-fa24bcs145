# Lab Final: Dagwood with Express and MongoDB
Name: Fatima Azhar | Roll: FA24-BCS-145
N = 45, P = 8, S = 5, L = 5

## Run
1. Copy `.env.example` to `.env` and set PORT, MONGO_URI, ADMIN_PASSWORD, SESSION_SECRET.
2. `npm install`, `npm run seed`, `npm start`

## Routes
- GET / : menu with search, filter, sort, pagination
- GET /products/:id : product details
- GET /admin/login : login form
- POST /admin/login : check password
- POST /admin/logout : destroy session
- GET /admin/products : product table
- GET /admin/products/new : new product form
- POST /admin/products : create
- GET /admin/products/:id/edit : edit form
- POST /admin/products/:id : update
- POST /admin/products/:id/delete : delete

## Files changed
- index.html, product.html converted to views/index.ejs, views/product.ejs
- style.css and imgs/ moved to public/
- Added: app.js, start.js, seed.js, package.json, .env.example, .gitignore, models/Product.js,
  routes/shop.js, routes/admin.js, middleware/requireAdmin.js, views/partials/, views/admin/, views/error.ejs

## AI tools used
Claude
