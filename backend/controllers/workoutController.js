const Workout = require('../models/workoutModel')
const mongoose = require('mongoose')

// GET all workouts — only for the logged in user
exports.getWorkouts = async (req, res) => {
  const user_id = req.user._id
  const workouts = await Workout.find({ user_id }).sort({ createdAt: -1 })
  res.status(200).json(workouts)
}

// GET single workout by ID — must belong to the logged in user
exports.getWorkout = async (req, res) => {
  const { id } = req.params
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid workout ID' })
  }
  const workout = await Workout.findOne({ _id: id, user_id: req.user._id })
  if (!workout) {
    return res.status(404).json({ error: 'Workout not found' })
  }
  res.status(200).json(workout)
}

// POST create a new workout — tied to logged in user
exports.createWorkout = async (req, res) => {
  const { title, load, reps } = req.body
  try {
    const workout = await Workout.create({ title, load, reps, user_id: req.user._id })
    res.status(200).json(workout)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

// DELETE a workout — must belong to the logged in user
exports.deleteWorkout = async (req, res) => {
  const { id } = req.params
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid workout ID' })
  }
  const workout = await Workout.findOneAndDelete({ _id: id, user_id: req.user._id })
  if (!workout) {
    return res.status(404).json({ error: 'Workout not found' })
  }
  res.status(200).json({ message: 'Workout deleted successfully' })
}

// PATCH update a workout — must belong to the logged in user
exports.updateWorkout = async (req, res) => {
  const { id } = req.params
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid workout ID' })
  }
  const changes = req.body
  const allowed = ['title', 'load', 'reps']
  if (!changes || typeof changes !== 'object' || Array.isArray(changes) ||
      !Object.keys(changes).length || Object.keys(changes).some(key => !allowed.includes(key))) {
    return res.status(400).json({ error: 'Update only title, load or reps' })
  }
  let workout
  try {
    workout = await Workout.findOneAndUpdate(
      { _id: id, user_id: req.user._id },
      { $set: changes },
      { new: true, runValidators: true }
    )
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid workout fields' })
    }
    throw error
  }
  if (!workout) {
    return res.status(404).json({ error: 'Workout not found' })
  }
  res.status(200).json(workout)
}
