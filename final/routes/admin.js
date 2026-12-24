const router = require('express').Router();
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

router.get('/products', (req, res) => res.render('admin/products'));

module.exports = router;
