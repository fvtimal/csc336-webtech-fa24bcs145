const router = require('express').Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  const products = await Product.find();
  res.render('index', { products });
});

router.get('/products/:id', async (req, res) => {
  const { id } = req.params;
  const product = /^[a-f\d]{24}$/i.test(id) ? await Product.findById(id) : null;
  if (!product) return res.status(404).render('error', { title: 'Product not found' });
  res.render('product', { product, title: product.name + ' | Dagwood' });
});

module.exports = router;
