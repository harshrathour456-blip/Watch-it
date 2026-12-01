require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const watches = [
  { name: 'Heritage Automatic', price: 24999, color: '#1f3a5f', description: 'Self-winding, navy dial' },
  { name: 'Regent Gold', price: 38500, color: '#d8c79a', description: 'Champagne dial, gold case' },
  { name: 'Aviator Mark II', price: 18750, color: '#2b2f36', description: 'Matte black, luminous hands' },
  { name: 'Sterling Dress', price: 15999, color: '#e8e8e4', description: 'Silver dial, slim profile' },
  { name: 'Mariner 200', price: 29900, color: '#0e4d64', description: 'Diver style, 200m water resistant' },
  { name: 'Chronos Skeleton', price: 45000, color: '#3b2a24', description: 'Open-heart mechanical movement' },
  { name: 'Emerald Classic', price: 21500, color: '#1f4a3a', description: 'Deep green dial, leather strap' },
  { name: 'Vintage 1962', price: 12499, color: '#a9825a', description: 'Hand-wound, retro tan dial' }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(watches);
    console.log('8 watches added to the products collection');
    process.exit();
  })
  .catch((err) => { console.error(err.message); process.exit(1); });
