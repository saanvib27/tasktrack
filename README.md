# TaskTrack – Student Task Manager

A small MERN-stack app that helps students add, view, update, delete and filter their study tasks.

## Features
- Add a task with a title, description and due date
- View all tasks, sorted by due date
- Edit and delete tasks
- Mark tasks as completed or pending
- Filter by All, Pending or Completed
- Input validation, with loading, empty and error states
- Responsive layout

## Technologies
MongoDB Atlas, Mongoose, Express.js, React, Node.js, Vite, Axios, CSS, dotenv

## Architecture
React (App.jsx) → Axios → Vite proxy → Express route → controller → Mongoose Task model → MongoDB

The response returns along the same path, and React reloads the task list.

## Folder structure
    server/  models/ routes/ controllers/ server.js
    client/  src/ (App.jsx, main.jsx, index.css) index.html vite.config.js

## Setup and installation
Requires Node.js 22.12+ and MongoDB (local or Atlas).

    git clone https://github.com/saanvib27/tasktrack.git
    cd tasktrack/server
    npm install
    cp .env.example .env      # Windows Command Prompt: copy .env.example .env
    cd ../client
    npm install

## Environment variables (server/.env)
| Name | Purpose | Example |
|---|---|---|
| PORT | API port | 5000 |
| MONGO_URI | MongoDB connection string | mongodb://127.0.0.1:27017/tasktrack |

## Running the application
Terminal 1, from the project folder:

    cd server
    npm run dev

Terminal 2, from the project folder:

    cd client
    npm run dev

Open http://localhost:5173

## API endpoints
| Method | Endpoint | Action |
|---|---|---|
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Edit a task or change its status |
| DELETE | /api/tasks/:id | Delete a task |

## Screenshots
![TaskTrack app](screenshots/app.png)
![CodeZero chat](screenshots/codezero.png)


### CodeZero tasks
1. **Tracing a feature:** asked how adding a task works. It traced the form, Vite proxy, route, controller and model. One correction: database failures show only "Server error" in the UI.
2. **Reviewing validation:** asked which inputs might be wrongly accepted. Claude's sandbox check showed that `dueDate: "tomorrow"` is rejected, although CodeZero first said it might be accepted.
3. **Checking the commit:** used Git Tree to confirm `.env.example` was committed and `.env` was not.

