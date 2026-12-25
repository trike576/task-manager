# TaskFlow – Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It provides users with a simple interface to organize tasks, manage priorities, track progress, and maintain their personal workflow.

## About the Project

Due to the limited time available for this assessment, I chose a simple, practical problem that could be addressed through a functional web application.

I built TaskFlow to demonstrate my understanding of full-stack development, including frontend development, REST API design, database integration, authentication, and CRUD operations.

I wasn't able to dedicate as much time to the project as I originally intended, and consequently, some of the features I had planned could not be implemented. I prioritized delivering a working application with the essential functionality rather than adding incomplete features.

## Features

- **User Authentication:** Register and log in using an email address and password.
- **Task Creation:** Create tasks with a title, description, priority, and status.
- **Task Management:** Edit and delete existing tasks.
- **Task Status:** Organize tasks into Pending, In Progress, and Completed.
- **Priority Management:** Assign Low, Medium, or High priority.
- **Dashboard:** View task statistics and an overview of tasks.
- **Search:** Find tasks using their titles or descriptions.
- **Filtering:** Filter tasks according to their current status.
- **Persistent Storage:** Store user accounts and tasks in MongoDB.
- **User-specific Tasks:** Each authenticated user can access their own tasks.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Communication | Axios, REST APIs |
| Development Tools | VS Code, Git, GitHub, Code0 |

## Architecture

TaskFlow follows a client-server architecture.

1. **Frontend:** React provides the user interface and manages application state.
2. **Backend:** Express.js handles HTTP requests, authentication, validation, and business logic.
3. **Database:** MongoDB stores user accounts and task records.
4. **Authentication:** JWT is used to authenticate users and protect task-related API endpoints.

### Application Flow

```text
        React Frontend
              |
              | HTTP Requests
              v
       Express.js Backend
              |
       Authentication
        (JWT + bcrypt)
              |
              v
         Mongoose
              |
              v
          MongoDB
```

## Screenshots

### Login
![TaskFlow Login](screenshots/login.png)

### Registration
![TaskFlow Registration](screenshots/register.png)

### Dashboard
![TaskFlow Dashboard](screenshots/dashboard.png)

## Project Structure

```text
task-manager/
│
├── client/                 # React frontend
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── config/
│   └── database.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Task.js
│
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│
├── scripts/
│   └── assignExistingTasks.js
│
├── server.js
├── .env
└── package.json
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/trike576/task-manager.git
cd task-manager
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

### 4. Start the backend

```bash
node server.js
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Retrieve authenticated user |
| GET | `/api/tasks` | Retrieve user's tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task endpoints require authentication.

## AI-Assisted Development – Code0

Code0 was used as a development assistance tool during the project.

The following activities were performed:

1. **Project Understanding**
   - Task: Understand the existing project architecture and codebase.
   - Code0 assistance: Helped explain the project structure, responsibilities of different files, and application workflow.
   - Independent verification: Reviewed the relevant source files and traced the frontend-to-backend request flow.
   - Outcome: Improved understanding of the existing codebase and its architecture.

2. **Bug Investigation**
   - Task: Identify potential bugs and problematic areas in the application.
   - Code0 assistance: Used its bug-hunting capability to inspect the project and highlight areas requiring attention.
   - Independent verification: Reviewed the suggestions against the actual implementation and tested relevant application workflows.
   - Outcome: Gained a clearer understanding of potential issues and debugging approaches.

3. **Frontend Styling Improvements**
   - Task: Improve the visual presentation of the application.
   - Code0 assistance: Helped inspect and refine CSS styling, including layout and component presentation.
   - Independent verification: Reviewed the resulting changes in the browser and checked the visual output.
   - Outcome: Improved the frontend's overall appearance.

Code0 was used as an assistance tool. Implementation decisions, review, and verification remained part of my development process.

## Current Limitations and Future Improvements

Because of the limited development time, the project currently focuses on its core task-management and authentication workflows. Some planned features were not implemented.

Potential future improvements include:

- Forgot-password and email OTP verification.
- Due-date reminders and notifications.
- More advanced task filtering and sorting.
- Task categories and labels.
- Improved automated testing.
- Additional dashboard analytics.
- Deployment to a production environment.

## Conclusion

Building TaskFlow gave me an opportunity to work through a complete full-stack development workflow, from designing the user interface and building REST APIs to integrating MongoDB and implementing authentication.

Although the final application does not include every feature I initially planned, it demonstrates a working implementation of the essential task-management workflows and provides a foundation for further development.