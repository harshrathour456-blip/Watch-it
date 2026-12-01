const express = require('express');
const Contact = require('../models/Contact');
const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const { name, email, phone, message } = req.body;
    await Contact.create({ name, email, phone, message });
    res.status(201).json({ message: 'Thank you! Your message has been received.' });
  } catch (err) { next(err); }
});

module.exports = router;
