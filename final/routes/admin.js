const router = require('express').Router();
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');

router.use((req, res, next) => { res.locals.adminPage = true; next(); });

router.get('/login', (req, res) => res.render('admin/login', { error: null }));
router.post('/login', (req, res) => {
  if (req.body.password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render('admin/login', { error: 'Wrong password' });
  }
  req.session.isAdmin = true;
  res.redirect('/admin/products');
});

router.use(requireAdmin); // every route below is protected

router.post('/logout', (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/admin/login');
  });
});

const fields = body => {
  const { name, price, category, image, description, stock } = body;
  const data = { name, price, category, image, description, stock };
  if (!stock) delete data.stock; // blank: default (new) or unchanged (edit)
  return data;
};
const notFound = res => res.status(404).render('error', { title: 'Product not found' });
const showForm = (res, product, action, errors = [], status = 200) =>
  res.status(status).render('admin/form', { product, action, errors, categories: Product.categories });
const messages = err => err.name === 'ValidationError'
  ? Object.values(err.errors).map(e => e.message)
  : [`Invalid value for ${err.path}`];
const isBadInput = err => ['ValidationError', 'CastError'].includes(err.name);

router.param('id', (req, res, next, id) => (/^[a-f\d]{24}$/i.test(id) ? next() : notFound(res)));

router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('admin/products', { products });
});

router.get('/products/new', (req, res) => showForm(res, {}, '/admin/products'));

router.post('/products', async (req, res) => {
  try {
    await Product.create(fields(req.body));
  } catch (err) {
    if (!isBadInput(err)) throw err;
    return showForm(res, req.body, '/admin/products', messages(err), 422);
  }
  req.flash('message', 'Product created');
  res.redirect('/admin/products');
});

router.get('/products/:id/edit', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return notFound(res);
  showForm(res, product, `/admin/products/${product.id}`);
});

router.post('/products/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByIdAndUpdate(id, fields(req.body), { runValidators: true });
    if (!product) return notFound(res);
  } catch (err) {
    if (!isBadInput(err)) throw err;
    return showForm(res, req.body, `/admin/products/${id}`, messages(err), 422);
  }
  req.flash('message', 'Product updated');
  res.redirect('/admin/products');
});

router.post('/products/:id/delete', async (req, res) => {
  if (!await Product.findByIdAndDelete(req.params.id)) return notFound(res);
  req.flash('message', 'Product deleted');
  res.redirect('/admin/products');
});

module.exports = router;
