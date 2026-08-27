const jwt = require('jsonwebtoken')
const User = require('../models/userModel')

// Helper: create JWT token
const createToken = (_id) => {
  return jwt.sign({ _id }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

// POST /api/auth/register
exports.register = async (req, res) => {
  const { name, email, password } = req.body
  try {
    const user = await User.signup(name, email, password)
    const token = createToken(user._id)
    res.status(201).json({ _id: user._id, name: user.name, email: user.email, token })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body
  try {
    const user = await User.login(email, password)
    const token = createToken(user._id)
    res.status(200).json({ _id: user._id, name: user.name, email: user.email, token })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}
