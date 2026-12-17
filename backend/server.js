const express = require('express')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const path = require('path')
const workoutRoutes = require('./routes/workout')
const authRoutes = require('./routes/auth')

dotenv.config()

const app = express()

// Middleware
app.use(express.json())
app.use((req, res, next) => {
  console.log(req.path, req.method)
  next()
})

// API Routes
app.use('/api/workouts', workoutRoutes)
app.use('/api/auth', authRoutes)

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/build')))
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'))
  })
}

// Connect to MongoDB then start server
const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is up and listening at: http://localhost:${PORT} — connected to DB`)
    })
  })
  .catch((error) => {
    console.error("Database connection failed. Check MONGO_URI and database availability.")
    process.exitCode = 1
  })
