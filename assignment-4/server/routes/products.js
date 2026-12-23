const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

const HIDE = '-_id -__v'; // keep the JSON clean

// GET /api/products - all products
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find().select(HIDE).sort({ id: 1 }).lean();
    res.status(200).json(products);
  } catch (err) { next(err); }
});

// GET /api/products/:id - one product
router.get('/:id', async (req, res, next) => {
  try {
    if (!/^\d+$/.test(req.params.id)) {
      return res.status(400).json({ error: 'Product id must be a number.' });
    }
    const product = await Product.findOne({ id: Number(req.params.id) }).select(HIDE).lean();
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    res.status(200).json(product);
  } catch (err) { next(err); }
});

module.exports = router;
