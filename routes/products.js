const express = require('express');
const Product = require('../models/Product');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: 1 });
    res.json(products);
  } catch (err) { next(err); }
});

router.post('/', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const { name, price, description, color, image } = req.body;
    const product = await Product.create({ name, price, description, color, image });
    res.status(201).json(product);
  } catch (err) { next(err); }
});

module.exports = router;
