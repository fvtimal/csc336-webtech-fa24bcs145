require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true }
}));
app.use(flash());
app.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin;
  res.locals.messages = req.flash('message');
  next();
});

app.use('/', require('./routes/shop'));
app.use('/admin', require('./routes/admin'));

// unknown URLs
app.use((req, res) => res.status(404).render('error', { title: 'Page not found' }));
// error handler: four parameters, registered last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Something went wrong' });
});

require('./start')(app);
