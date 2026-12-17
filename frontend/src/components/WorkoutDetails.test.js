import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { AuthContext } from '../context/AuthContext'
import { WorkoutsContext } from '../context/WorkoutContext'
import WorkoutDetails from './WorkoutDetails'

const originalFetch = global.fetch
afterEach(() => { global.fetch = originalFetch })

function setup(ok) {
  const dispatch = jest.fn()
  global.fetch = jest.fn().mockResolvedValue({ ok, status: ok ? 200 : 401 })
  render(
    <AuthContext.Provider value={{ user: { token: 'test-token' } }}>
      <WorkoutsContext.Provider value={{ dispatch }}>
        <WorkoutDetails workout={{ _id: 'w1', title: 'Press' }} />
      </WorkoutsContext.Provider>
    </AuthContext.Provider>
  )
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
  return dispatch
}

test('sends the token and removes the workout by its original ID', async () => {
  const dispatch = setup(true)
  expect(global.fetch).toHaveBeenCalledWith('/api/workouts/w1', {
    method: 'DELETE', headers: { Authorization: 'Bearer test-token' }
  })
  await waitFor(() => expect(dispatch).toHaveBeenCalledWith({
    type: 'DELETE_WORKOUT', payload: expect.objectContaining({ _id: 'w1' })
  }))
})

test('keeps the workout if the session has expired', async () => {
  const dispatch = setup(false)
  await screen.findByRole('alert')
  expect(dispatch).not.toHaveBeenCalled()
})
