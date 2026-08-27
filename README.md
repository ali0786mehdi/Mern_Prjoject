# 💪 Workout Tracker — MERN Stack

A full-stack Workout Tracker app built with MongoDB, Express, React, and Node.js.

---

## 📁 Folder Structure

```
workout-tracker/
├── backend/
│   ├── controllers/
│   │   └── workoutController.js
│   ├── models/
│   │   └── workoutModel.js
│   ├── routes/
│   │   └── workout.js
│   ├── .env.example          ← copy this to .env and fill in your values
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── WorkoutDetails.js
│   │   │   └── WorkoutForm.js
│   │   ├── context/
│   │   │   └── WorkoutContext.js
│   │   ├── hooks/
│   │   │   └── useworkoutContext.js
│   │   ├── pages/
│   │   │   └── Home.js
│   │   ├── App.css
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   ├── .gitignore
│   └── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone / Download the Project

```bash
cd C:\Users\autocad
# The project is already at workout-tracker\
```

---

### 2. Set Up the Backend

#### a. Install dependencies

```bash
cd workout-tracker\backend
npm install
```

#### b. Create your `.env` file

Copy the example file:

```bash
copy .env.example .env
```

Then open `.env` and fill in your values:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/workout-tracker?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
```

> **MongoDB Atlas (free):** Go to https://cloud.mongodb.com → Create a free cluster → Get your connection string.
> Replace `<username>` and `<password>` with your Atlas credentials.

#### c. Start the backend server

```bash
npm run dev
```

You should see:
```
Server is up and listening at: http://localhost:5000 — connected to DB
```

---

### 3. Set Up the Frontend

Open a **new terminal window**, then:

```bash
cd workout-tracker\frontend
npm install
npm start
```

The React app will open at **http://localhost:3000**

> The frontend proxies all `/api` requests to `http://localhost:5000` automatically (configured in `package.json`).

---

## 🚀 Running the App

You need **two terminals** running at the same time:

| Terminal | Command | URL |
|----------|---------|-----|
| Backend | `cd backend && npm run dev` | http://localhost:5000 |
| Frontend | `cd frontend && npm start` | http://localhost:3000 |

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api/workouts`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/workouts` | Get all workouts |
| GET | `/api/workouts/:id` | Get a single workout |
| POST | `/api/workouts` | Create a new workout |
| PATCH | `/api/workouts/:id` | Update a workout |
| DELETE | `/api/workouts/:id` | Delete a workout |

**POST body example:**
```json
{
  "title": "Bench Press",
  "load": 60,
  "reps": 10
}
```

---

## 🛠️ Tech Stack

- **MongoDB** — Database (via Mongoose)
- **Express.js** — Backend framework
- **React** — Frontend UI (with Context API)
- **Node.js** — Runtime

---

## 👤 Author

Ali Mehdi Mirza — [github.com/ali0786mehdi](https://github.com/ali0786mehdi)
