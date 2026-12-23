// MongoDB connection (Mongoose) and first-run seeding of the products collection.
const mongoose = require('mongoose');
const Product = require('./models/Product');
const seedProducts = require('./seed/products');

async function connect() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dagwood';
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log('Connected to MongoDB:', mongoose.connection.name);

  if (await Product.countDocuments() === 0) {
    await Product.insertMany(seedProducts);
    console.log(`Seeded ${seedProducts.length} products.`);
  }
}

module.exports = { connect };
