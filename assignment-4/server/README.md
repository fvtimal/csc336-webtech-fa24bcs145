# Backend — how to run

**Stack:** Node.js + Express · **Database:** MongoDB (Mongoose) · **Auth:** JWT (bcrypt-hashed passwords)

## Database expected
A MongoDB server running locally on the default port (`mongodb://127.0.0.1:27017`).
The database `dagwood` is created automatically. On first start the server creates the
collections `users`, `products` and `orders` and inserts the 10 menu products — nothing to set up by hand.
You can watch the data appear in MongoDB Compass.

## Run
1. Make sure MongoDB is running (on Windows it normally runs as a service; check Services → "MongoDB Server").
2. Copy `.env.example` to `.env`.
3. In this folder:
   ```
   npm install
   npm start
   ```
4. Open http://localhost:3000 (the server also serves the frontend).

## API
| Method | Route | Auth | Success | Errors |
|---|---|---|---|---|
| GET | /api/products | no | 200 | |
| GET | /api/products/:id | no | 200 | 400, 404 |
| POST | /api/auth/register | no | 201 | 400, 409 |
| POST | /api/auth/login | no | 200 | 400, 401 |
| POST | /api/orders | **Bearer token** | 201 | 400, 401 |
| GET | /api/orders | **Bearer token** | 200 | 401 |

Middleware: `middleware/logger.js` (request logger) and `middleware/auth.js` (JWT check on /api/orders).
Models (`models/`): `Product`, `User`, `Order` (order items are embedded in the order document).
