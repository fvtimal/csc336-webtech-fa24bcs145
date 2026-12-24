require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// N = 45, so P = (45 % 5) + 8 = 8
const [S, C, B, D] = Product.categories;
const rows = [
  ['Cocktail (With Fries)', 870, S, 'Cocktail.jpg', 15, 'Layered chicken with fresh vegetables and signature sauces.'],
  ['Fillet Steak (With Fries)', 850, S, 'Fillet Steak.jpg', 3, 'Grilled fillet steak with vegetables and bold sauces.'],
  ['Cheese Lover (With Fries)', 850, S, 'Cheese Lover.jpg', 0, 'Melted cheese with mildly spiced chicken.'],
  ['3 Chicken Strips + Fries + Dynamite Sauce', 600, C, 'chicken tenders + fries.jpg', 12, 'Three crispy strips with fries and dynamite sauce.'],
  ['6 Chicken Strips + Dynamite Sauce', 900, C, 'chicken tenders6.jpg', 4, 'Six crispy strips with dynamite sauce.'],
  ['Large French Fries', 500, C, 'Large Fries.jpg', 20, 'A large portion of golden fries.'],
  ['Pepsi', 150, B, 'pepsi.jpg', 30, 'Chilled Pepsi.'],
  ['Walnut Chocolate Brownie', 399, D, 'Walnut Brownie.jpg', 8, 'Rich chocolate brownie with walnuts.']
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(rows.map(([name, price, category, file, stock, description]) =>
      ({ name, price, category, image: '/imgs/' + file, stock, description })));
    console.log(`Seeded ${rows.length} products`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
