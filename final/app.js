require('dotenv').config();
const path = require('path');
const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', require('./routes/shop'));

// unknown URLs
app.use((req, res) => res.status(404).render('error', { title: 'Page not found' }));
// error handler: four parameters, registered last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Something went wrong' });
});

require('./start')(app);
