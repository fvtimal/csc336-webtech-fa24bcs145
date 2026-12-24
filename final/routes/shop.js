const router = require('express').Router();
const Product = require('../models/Product');

const S = (45 % 4) + 4; // 5 products per page
const L = (45 % 6) + 2; // low stock below 5
const sorts = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: 1 }
};
const text = v => (typeof v === 'string' ? v.trim() : '');

router.get('/', async (req, res) => {
  const q = text(req.query.q);
  const category = text(req.query.category);
  const sort = Object.hasOwn(sorts, text(req.query.sort)) ? req.query.sort : 'newest';

  const filter = {};
  if (q) filter.name = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (category) filter.category = category;

  const total = await Product.countDocuments();
  const count = await Product.countDocuments(filter);
  const pages = Math.max(1, Math.ceil(count / S));
  let page = Number(req.query.page);
  if (!Number.isInteger(page) || page < 1) page = 1;
  if (page > pages) page = pages;

  const products = await Product.find(filter).sort(sorts[sort]).skip((page - 1) * S).limit(S);
  const categories = await Product.distinct('category');
  const link = n => '/?' + new URLSearchParams({ q, category, sort, page: n });

  res.render('index', { products, categories, q, category, sort, page, pages, count, total, L, link });
});

router.get('/products/:id', async (req, res) => {
  const { id } = req.params;
  const product = /^[a-f\d]{24}$/i.test(id) ? await Product.findById(id) : null;
  if (!product) return res.status(404).render('error', { title: 'Product not found' });
  res.render('product', { product, title: product.name + ' | Dagwood' });
});

module.exports = router;
