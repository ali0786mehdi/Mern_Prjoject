const express = require('express')
const {
  createWorkout,
  getWorkouts,
  getWorkout,
  updateWorkout,
  deleteWorkout
} = require('../controllers/workoutController')

const router = express.Router()

// GET all workouts
router.get('/', getWorkouts)

// GET a single workout by ID
router.get('/:id', getWorkout)

// POST create a new workout
router.post('/', createWorkout)

// DELETE a workout by ID
router.delete('/:id', deleteWorkout)

// PATCH update a workout by ID
router.patch('/:id', updateWorkout)

module.exports = router
