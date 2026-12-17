const jwt = require('jsonwebtoken')
const User = require('../models/userModel')

const requireAuth = async (req, res, next) => {
  // Check for Authorization header
  const { authorization } = req.headers

  if (!authorization) {
    return res.status(401).json({ error: 'Authorization token required' })
  }

  // Format: "Bearer <token>"
  const token = authorization.split(' ')[1]

  try {
    const { _id } = jwt.verify(token, process.env.JWT_SECRET)
    // Attach user to request (only _id, no password)
    req.user = await User.findById(_id).select('_id name email')
    if (!req.user) return res.status(401).json({ error: 'Account no longer available' })
    next()
  } catch (error) {
    res.status(401).json({ error: 'Request is not authorized' })
  }
}

module.exports = requireAuth
