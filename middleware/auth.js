const jwt = require('jsonwebtoken');

// SECURITY 1: Authentication - "who are you?" (checks the login token)
function authenticate(req, res, next) {
  const header = req.headers.authorization || '';          // "Bearer <token>"
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Please login first' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);  // token is real and not expired
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// SECURITY 2: Authorization - "are you allowed to do this?" (checks the role)
function authorize(role) {
  return (req, res, next) => {
    if (req.user && req.user.role === role) return next();
    res.status(403).json({ message: 'You are not allowed to do this' });
  };
}

module.exports = { authenticate, authorize };
