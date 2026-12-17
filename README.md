# Workout tracker

A MERN exercise in keeping each account's workouts separate. The React client sends a bearer token with requests. [Workout queries](backend/controllers/workoutController.js) include the signed-in user's ID.

## Run locally

Use Node.js 22, npm and a running MongoDB instance. From the repository root, copy [backend/.env.example](backend/.env.example) to `backend/.env`. Set `MONGO_URI` to your local database URI, keep port 5000 and set `JWT_SECRET` to a private random value. Leave production mode off for development.

In one terminal run

```sh
cd backend
npm ci
npm run dev
```

In a second terminal, starting from the repository root, run

```sh
cd frontend
npm install
npm start
```

Open [localhost:3000](http://localhost:3000). The development server proxies API requests to port 5000.

## Check the account boundary

1. Register a test account. Add a bench press workout with 60 kg and 10 reps. Reload and confirm it persists.
2. Sign in with a different account in another browser profile. Its list should be empty.
3. Delete the workout in the original account. It should disappear immediately and stay gone after a reload.

## API

Register with `POST /api/auth/register` using name, email and password. Sign in with `POST /api/auth/login` using email and password. Send the returned token as `Authorization: Bearer <token>` on workout requests.

| Route | Operation |
| --- | --- |
| GET /api/workouts | List your workouts, newest first |
| POST /api/workouts | Create a workout with title, load and reps |
| GET /api/workouts/:id | Read one workout |
| PATCH /api/workouts/:id | Update title, load or reps |
| DELETE /api/workouts/:id | Delete a workout and return a confirmation message |

The client stores the session in local storage. Signing out clears local state. The server issues seven-day tokens and has no revocation endpoint.
