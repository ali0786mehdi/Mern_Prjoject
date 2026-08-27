import { useAuthContext } from './useAuthContext'
import { useWorkoutsContext } from './useworkoutContext'

export const useLogout = () => {
  const { dispatch } = useAuthContext()
  const { dispatch: workoutsDispatch } = useWorkoutsContext()

  const logout = () => {
    // Remove user from localStorage
    localStorage.removeItem('user')
    // Dispatch logout action
    dispatch({ type: 'LOGOUT' })
    // Clear workouts from state
    workoutsDispatch({ type: 'SET_WORKOUTS', payload: null })
  }

  return { logout }
}
