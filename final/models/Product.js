const mongoose = require('mongoose');

const categories = ['Sandwich with Fries', 'Chicken with Fries', 'Beverages', 'Desserts'];
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true, enum: categories },
  image: String,
  description: String,
  stock: { type: Number, min: 0, default: 10 }
}, { timestamps: true });

const Product = mongoose.model('Product', schema);
Product.categories = categories;
module.exports = Product;
