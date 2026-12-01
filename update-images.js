require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const images = {
  'Heritage Automatic': '/images/watches/heritage-automatic.jpg',
  'Regent Gold': '/images/watches/regent-gold.jpg',
  'Aviator Mark II': '/images/watches/aviator-mark-ii.jpg',
  'Sterling Dress': '/images/watches/sterling-dress.jpg',
  'Mariner 200': '/images/watches/mariner-200.jpg',
  'Chronos Skeleton': '/images/watches/chronos-skeleton.jpg',
  'Emerald Classic': '/images/watches/emerald-classic.jpg',
  'Vintage 1962': '/images/watches/vintage-1962.jpg'
};

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    for (const name in images) {
      const result = await Product.updateOne({ name }, { image: images[name] });
      console.log(name, result.matchedCount ? 'updated' : 'NOT FOUND');
    }
    process.exit();
  })
  .catch((err) => { console.log(err.message); process.exit(1); });