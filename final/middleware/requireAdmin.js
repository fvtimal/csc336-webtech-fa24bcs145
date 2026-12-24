module.exports = (req, res, next) => {
  if (req.session.isAdmin) return next();
  req.flash('message', 'Please log in first');
  res.redirect('/admin/login');
};
