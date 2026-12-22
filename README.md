# TaskTrack – Student Task Manager
A small MERN app to add, view, edit, delete and filter study tasks.

## Features
- Add, list, edit and delete tasks (title, description, due date)
- Mark tasks completed or pending, and filter by status
- Input validation, plus loading, empty and error states
- Responsive layout

## Technologies
MongoDB, Mongoose, Express, React, Node.js, Vite, Axios, CSS, dotenv

## Structure
    server/  models/ routes/ controllers/ server.js
    client/  src/ (App.jsx, main.jsx, index.css) index.html vite.config.js

## Setup
Requires Node.js 22.12+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env      # Windows: copy .env.example .env
    npm run dev

In a second terminal:

    cd client
    npm install
    npm run dev               # open http://localhost:5173

## Environment variables (server/.env)
| Name | Purpose | Example |
|---|---|---|
| PORT | API port (the Vite proxy expects 5000) | 5000 |
| MONGO_URI | MongoDB connection string | mongodb://127.0.0.1:27017/tasktrack |

## API
| Method | Endpoint | Action |
|---|---|---|
| GET | /api/tasks | List tasks by due date |
| POST | /api/tasks | Create (title and dueDate required) |
| PUT | /api/tasks/:id | Edit or change `completed` |
| DELETE | /api/tasks/:id | Delete |

## Testing

| Check | Result |
|---|---|
| Frontend production build | Passed |
| API create, list, edit, delete, completed/pending | Passed |
| Missing or blank title, missing or invalid date, empty edit, bad JSON, bad ID (400) | Passed |
| Delete of unknown ID (404) | Passed |
| Data kept after restarting MongoDB and the server | Passed |
| Browser: add, edit, delete, status change, Pending/Completed/All filters | Passed |
| Browser: empty and error states, no sideways scroll at 360px | Passed |



## CodeZero usage
- Prompt (AI Chat, OpenRouter): "Explain how adding a task works, from the form in App.jsx to saving in MongoDB. Don't change any code."
- Result: it traced App.jsx, the Vite proxy, Express route, controller and Task model.
- Verified: I compared the route, controller and error handler with the code.
- Correction: database failures show only "Server error" in the UI.
- Git Tree: checked that my first commit had `.env.example` and not `.env`.
- Chat with Copilot failed (403), so I switched to OpenRouter.
- No application code was changed using CodeZero.

- Prompt 2: reviewed validation in Task.js and taskController.js.
- Verified: dueDate "tomorrow" is rejected, correcting CodeZero's first answer.
- Known limitations: past due dates and numeric titles are accepted.