const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const requireAuth = require('../middleware/auth');
const router = express.Router();

const NAME_RE = /^[A-Za-z][A-Za-z .'-]{2,49}$/;
const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
const PHONE_RE = /^03\d{2}-?\d{7}$/;
const ADDRESS_RE = /^(?=.*[A-Za-z])[A-Za-z0-9\s,.#\/-]{10,100}$/;

// Every order route needs a logged-in user
router.use(requireAuth);

// POST /api/orders  { customer: {fullname,email,phone,address}, items: [{productId, qty}] }
router.post('/', async (req, res, next) => {
  try {
    const { customer, items } = req.body || {};

    if (!customer || !NAME_RE.test(customer.fullname || '') || !EMAIL_RE.test(customer.email || '') ||
        !PHONE_RE.test(customer.phone || '') || !ADDRESS_RE.test(customer.address || '')) {
      return res.status(400).json({ error: 'Invalid customer details (name, email, phone or address).' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'The cart is empty.' });
    }
    const validItems = items.every(i => Number.isInteger(i.productId) && Number.isInteger(i.qty) && i.qty >= 1 && i.qty <= 20);
    if (!validItems) return res.status(400).json({ error: 'Each item needs a numeric productId and a qty from 1 to 20.' });

    // Prices come from the database, never from the browser
    const ids = [...new Set(items.map(i => i.productId))];
    const found = await Product.find({ id: { $in: ids } }).lean();
    const byId = new Map(found.map(p => [p.id, p]));
    if (ids.some(id => !byId.has(id))) {
      return res.status(400).json({ error: 'One or more products do not exist.' });
    }

    const orderItems = items.map(i => ({
      productId: i.productId,
      name: byId.get(i.productId).name,
      qty: i.qty,
      unitPrice: byId.get(i.productId).price
    }));
    const total = orderItems.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

    const order = await Order.create({
      user: req.user.id,
      customer: {
        fullname: customer.fullname.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
        address: customer.address.trim()
      },
      items: orderItems,
      total
    });

    res.status(201).json({ orderId: order._id.toString(), total, createdAt: order.createdAt });
  } catch (err) { next(err); }
});

// GET /api/orders - the logged-in user's own orders
router.get('/', async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).lean();
    res.status(200).json(orders.map(o => ({
      orderId: o._id.toString(),
      total: o.total,
      itemCount: o.items.reduce((sum, i) => sum + i.qty, 0),
      createdAt: o.createdAt
    })));
  } catch (err) { next(err); }
});

module.exports = router;
