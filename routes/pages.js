const express = require('express');
const path = require('path');
const router = express.Router();

const page = (file) => (req, res) => res.sendFile(path.join(__dirname, '../views', file));

router.get('/', page('index.html'));
router.get('/contact', page('contact.html'));
router.get('/support', page('support.html'));
router.get('/admin', page('admin.html'));

module.exports = router;
