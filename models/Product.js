const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [60, 'Name must be 60 characters or less']
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [1, 'Price must be at least 1'],
      max: [10000000, 'Price is too high']
    },
    description: { type: String, trim: true, maxlength: [150, 'Description is too long'] },
    color: { type: String, default: '#1f3a5f', match: [/^#[0-9a-fA-F]{6}$/, 'Color must look like #1f3a5f'] },
    image: { type: String, trim: true, maxlength: 300 }
  },
  { timestamps: true, collection: 'products' }  
);

module.exports = mongoose.model('Product', productSchema);
