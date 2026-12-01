require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const mongoSanitize = require('express-mongo-sanitize');
const path = require('path');
const sanitizeBody = require('./middleware/sanitize');

const app = express();

app.use(express.json({ limit: '10kb' }));      
app.use(mongoSanitize());                      
app.use(sanitizeBody);                          
app.use(express.static(path.join(__dirname, 'public'))); 

app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/contact', require('./routes/contact'));
app.use('/', require('./routes/pages'));        

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {        
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected (ecommerce_db)');
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`Watch it running at http://localhost:${port}`));
  })
  .catch((err) => console.error('Database connection failed:', err.message));
