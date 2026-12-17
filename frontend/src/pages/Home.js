import { useEffect, useState } from 'react'
import WorkoutDetails from '../components/WorkoutDetails'
import WorkoutForm from '../components/WorkoutForm'
import { useWorkoutsContext } from '../hooks/useworkoutContext'
import { useAuthContext } from '../hooks/useAuthContext'

const Home = () => {
  const { workouts, dispatch } = useWorkoutsContext()
  const { user } = useAuthContext()

  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return
    const controller = new AbortController()
    const { signal } = controller
    const fetchWorkouts = async () => {
      try {
        const response = await fetch('/api/workouts', {
          signal,
          headers: { Authorization: `Bearer ${user.token}` }
        })
        if (!response.ok) throw new Error()
        const json = await response.json()
        if (!signal.aborted) dispatch({ type: 'SET_WORKOUTS', payload: json })
      } catch {
        if (!signal.aborted) setError('Could not load workouts. Refresh or sign in again.')
      }
    }
    setError(null)
    fetchWorkouts()
    return () => controller.abort()
  }, [dispatch, user])

  return (
    <div className="home">
      <div className="workouts">
        {workouts && workouts.map((workout) => (
          <WorkoutDetails key={workout._id} workout={workout} />
        ))}
        {workouts && workouts.length === 0 && (
          <p className="no-workouts">No workouts yet. Add your first one! 💪</p>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
      {workouts && <WorkoutForm />}
    </div>
  )
}

export default Home
