import { useState } from 'react'
import { useAuthContext } from '../hooks/useAuthContext'
import { useWorkoutsContext } from '../hooks/useworkoutContext'

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useWorkoutsContext()

  const { user } = useAuthContext()
  const [error, setError] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!user || deleting) return
    setDeleting(true)
    setError(null)
    try {
      const response = await fetch('/api/workouts/' + workout._id, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` }
      })
      if (!response.ok) {
        setError(response.status === 401 ? 'Sign in again to delete this workout.' : 'Could not delete this workout.')
        return
      }
      // The API returns a message. The reducer needs the original workout ID.
      dispatch({ type: 'DELETE_WORKOUT', payload: workout })
    } catch {
      setError('Connection lost. Refresh to check whether the workout was deleted.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p><strong>Load (kg):</strong> {workout.load}</p>
      <p><strong>Reps:</strong> {workout.reps}</p>
      <p><strong>Added on:</strong> {new Date(workout.createdAt).toLocaleDateString()}</p>
      <button type="button" onClick={handleDelete} disabled={deleting}>
        {deleting ? 'Deleting…' : 'Delete'}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}

export default WorkoutDetails
