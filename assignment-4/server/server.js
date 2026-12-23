require('dotenv').config();
const path = require('path');
const express = require('express');
const { connect } = require('./db');
const logger = require('./middleware/logger');

if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'dev-only-secret-change-me';
  console.warn('Warning: JWT_SECRET not set in .env, using an insecure default.');
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);

// Allow the frontend to call the API even if opened from another origin (e.g. Live Server)
app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  });
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json());

app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api', (req, res) => res.status(404).json({ error: 'Route not found.' }));

// Serve the website itself from ../frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Error handler (bad JSON -> 400, anything else -> 500)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body.' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

connect()
  .then(() => app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`)))
  .catch(err => {
    console.error('Could not connect to MongoDB:', err.message);
    console.error('Check MONGODB_URI in server/.env and that MongoDB is running.');
    process.exit(1);
  });
