# Frigga TaskFlow - MERN Stack Task Management Application

## Project Overview
Frigga TaskFlow is a full-stack MERN application for managing personal tasks. It features a React frontend with Vite and a Node.js/Express backend with MongoDB. The application implements complete CRUD (Create, Read, Update, Delete) operations for task management with search, filtering, and sorting capabilities.

## Features
- **Create tasks** - Add new tasks with title and optional description
- **Read tasks** - View all tasks, single task details, with search and filtering
- **Update tasks** - Edit task title, description, and completion status
- **Delete tasks** - Remove tasks permanently
- **Search functionality** - Search tasks by title or description
- **Filtering** - Filter by all, pending, or completed tasks
- **Sorting** - Sort by newest or oldest
- **Dashboard statistics** - Real-time total, completed, and pending counts
- **Responsive design** - Works on desktop and mobile devices

## Technology Stack
### Frontend
- React 19 with React DOM
- Vite 8.4.0 (dev server & build)
- Oxlint for code linting
- CSS3 with custom properties for theming

### Backend
- Node.js with Express 5
- Mongoose ODM for MongoDB
- Joi for input validation
- dotenv for environment configuration
- Supertest for API testing
- Mocha & Chai for test framework

### Database
- MongoDB (local or Atlas)

### Development Tools
- VS Code with Code0 extension
- npm for package management
- Git for version control

## Architecture
```
Frontend (React + Vite)  ↔  Backend (Express API)  ↔  MongoDB
```

The frontend consumes the REST API endpoints to perform CRUD operations. The backend validates input using Joi, persists data to MongoDB, and handles errors with a centralized error handler.

## Setup & Installation

### Prerequisites
- Node.js (v18 or newer)
- MongoDB (local or Atlas)
- npm or yarn
- VS Code with Code0 extension

### Backend Setup
```bash
cd server
npm install
# Create .env file:
cp .env.example .env
# Start MongoDB
# Then:
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
# Start development server:
npm run dev
```

### Environment Variables
See `.env.example` in the server directory for all available variables.

## API Endpoints
| Method | Endpoint | Description | Auth | Validation |
|--------|----------|-------------|------|-----------|
| GET | `/api/health` | Health check | No | No |
| GET | `/api/tasks` | Fetch all tasks | No | No |
| GET | `/api/tasks/:id` | Fetch single task | No | No |
| POST | `/api/tasks` | Create new task | No | Title required |
| PUT | `/api/tasks/:id` | Update task | No | At least one field |
| DELETE | `/api/tasks/:id` | Delete task | No | ID format |

## Running Tests
```bash
cd server
npm test
```

All 9 CRUD tests should pass, covering health check, create, read, update, delete, validation, and error handling.

## Code0 Activities
The following 5 activities can be performed using the Code0 VS Code extension:

### 1. Explore Code Graph
- Use Code0 to explore the project structure, understand the module dependencies, and trace the relationship between routes, models, and middleware.
- **Evidence**: Screenshot of Code0 code graph view showing the project structure.

### 2. Trace Task Creation Flow
- Trace a task creation request from the API route through validation middleware to the Mongoose model.
- **Evidence**: Code path trace diagram or screenshots showing the request flow.

### 3. Fix Joi Import Error
- Identify and fix the missing `joi` dependency that was imported but not installed.
- **Evidence**: `npm install joi` command output and confirmation that tests pass afterward.

### 4. Fix Test Connection Handling
- Restructure the Mocha test `before`/`after` hooks to properly manage mongoose database connections and avoid conflicts.
- **Evidence**: Updated test file showing proper connection management, and `npm test` passing results.

### 5. Fix Invalid ID Handling
- Add proper error handling for invalid ObjectId in the PUT route, returning 400 instead of 500.
- **Evidence**: Updated route handler code and test confirmation that invalid IDs return 400 status.

## Git & Repository
- Initialize Git repository for version control
- `.gitignore` excludes `node_modules`, `.env`, build outputs, and logs
- Prepare for GitHub remote creation

## Known Limitations
- MongoDB required for full functionality (local or Atlas)
- Frontend requires running backend API server
- No authentication/authorization implemented
- Single-user system (no user accounts)

## AI Development Experience
This assessment was completed with the assistance of AI coding tools (Cline) for debugging CommonJS/ES-module mismatches, fixing mongoose connection handling in tests, and resolving validation import errors. The core application logic and UI were developed as a standard MERN stack implementation.