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
# Or on port 5175 (matches FRONTEND_URL in server/.env for local CORS):
npx vite --host localhost --port 5175 --strictPort
```

### Environment Variables
- Server (`server/.env.example`): `MONGODB_URI`, `PORT`, `FRONTEND_URL` (exact allowed frontend origin, e.g. `http://localhost:5175`), `NODE_ENV`.
- Client (`client/.env.example`): `VITE_API_URL` (e.g. `http://localhost:5000/api`).
- Never commit real `.env` files — they are gitignored.

## Screenshots
Real screenshots captured from the running application (Chrome via Playwright, 1400px desktop):

![Dashboard](screenshots/dashboard-desktop.png)

![Task creation form filled in](screenshots/task-creation.png)

![Task list with multiple tasks](screenshots/task-list.png)

![Dashboard statistics with completed tasks](screenshots/completed-stats.png)

**Note**: The original screenshots in this repository were captured during feature testing and contained `ZZTEST` task titles. These have been replaced with clean-state screenshots showing only the two original pre-existing tasks: "Prepare interview notes" (pending) and "Write project README" (completed). The browser testing results below confirm that all `ZZTEST` tasks were properly cleaned up, leaving only the two original tasks intact.

## Browser Testing Results
Verified by driving the real UI in Chrome (Playwright) against the running frontend (`http://localhost:5175`), backend (`http://localhost:5000`) and MongoDB. Test data used identifiable `ZZTEST` titles and was deleted afterwards; the two pre-existing tasks were left untouched. Results: **0 console errors, 0 page errors, 0 failed network requests** during the run.

| Check | Result | Evidence |
|-------|--------|----------|
| Dashboard renders (no blank screen) | PASS | Title + stats rendered; `GET /api/tasks` returned 200 in-browser |
| Create task | PASS | `ZZTEST Alpha task`, `ZZTEST Beta task`, `Weekly project review` created via form; stats Total 2 → 5 |
| Edit task | PASS | `ZZTEST Alpha task` → `ZZTEST Alpha edited` saved and displayed |
| Mark completed | PASS | Stats Completed 1 → 2; task shows `Undo` |
| Mark incomplete | PASS | Stats Completed 2 → 1; `Complete` button returns |
| Delete task | PASS | `ZZTEST Beta task` deleted via UI; absent after reload |
| Search | PASS | Searching `ZZTEST Alpha edited` shows only that task |
| Filter (All/Pending/Completed) | PASS | Completed filter shows only completed; Pending shows only pending |
| Sort (Newest/Oldest) | PASS | Visible order reverses exactly between Newest and Oldest |
| Persistence after browser reload | PASS | Edited/completed state and task list unchanged after reload |
| Cleanup of test data | PASS | All `ZZTEST` tasks removed via UI; only the 2 pre-existing tasks remain |

Automated API tests: `cd server && npm test` — **9 passing** (Mocha/Chai/Supertest against isolated `taskflow_test` database; see Activity 4 below).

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

## AI-Assisted Development — CodeZero Activities
The following 5 read-only CodeZero activities were completed during the assessment. All activities involved inspection, tracing, and analysis only — no application source files were modified.

### Activity 1: Project Architecture Inspection
Inspected the full repository structure across both `client/` and `server/`.
- **Frontend**: React 19 + Vite 8.4.0 with `@vitejs/plugin-react`, oxlint, single-page dashboard (`Dashboard`, `TaskForm`, `TaskList`, `TaskItem`, `SearchFilter` components), `main.jsx` entry, `vite.config.js`.
- **Backend**: Express 5 (ES modules), Mongoose 9 ODM, Joi validation, dotenv configuration, centralized error handler, 404 handler.
- **Database**: MongoDB via Mongoose `Task` schema with `title`, `description`, `completed`, `timestamps: true`.
- **Tests**: Mocha + Chai + Supertest test suite targeting isolated `taskflow_test` database.
- **Git**: Repository at `main` with `origin` configured; `screenshot.png` untracked.

### Activity 2: Task Creation Flow Trace
Traced the complete task creation path from UI to database:
1. `TaskForm.handleSubmit` → `Dashboard.handleCreate` → `fetch(POST /api/tasks)`
2. Express `express.json()` body parsing → `validateTaskCreate` Joi middleware → `new Task(req.body)` → `task.save()`
3. MongoDB insert → `201 Created` `{success: true, data: savedTask}` → frontend `setTasks([c, ...prev])`
Documented both success (201) and error (400 Joi validation) paths.

### Activity 3: Validation and Error Handling
Inspected `TaskForm.jsx`, `validate.js`, `errorHandler.js`, and `Task.model.js`.
- **Required fields**: `title` required (Joi + Mongoose); `description` and `completed` optional.
- **Length limits**: `title` 1–100 chars; `description` max 500 chars; Joi `abortEarly: false` collects all errors.
- **HTTP statuses**: 400 for Joi/Mongoose validation errors, 409 for duplicate key (unreachable — no unique index), 500 for generic errors.
- **Frontend → backend error transport**: Frontend discards server `message`/`errors`, shows generic string ("Create failed").
- **Defects identified**: (1) `setTasks([c, ...prev])` stores response wrapper instead of `c.data`, breaking subsequent task operations; (2) blanket 400 in route try/catch masks server errors as client errors; (3) mass assignment in PUT via `Object.keys(req.body).forEach(key => task[key] = req.body[key])`; (4) silent client-side validation failure with no UI feedback; (5) dead duplicate-key error handler (no unique index exists); (6) no field-level error mapping in Joi responses.

### Activity 4: Automated Test Analysis
Inspected `server/tests/task.test.js` and `server/package.json`.
- **Framework**: Mocha 10.2.0 + Chai 4.3.7 + Supertest 6.3.3, run via `mocha --require dotenv/config --timeout 10000 "tests/**/*.test.js"`.
- **Database**: Isolated `taskflow_test` database; `before`/`after` hooks connect/disconnect/drop.
- **Test cases**: 9 tests covering health check, create (valid/invalid), read (all/one), update, delete, 404 for nonexistent ID, and invalid ID format.
- **Actual result**: All 9 tests pass (`9 passing, 92ms`). Verified by executing `npm test` from `server/` against local MongoDB.
- **Missing coverage**: no tests for GET nonexistent ID, GET invalid ID, PUT nonexistent ID, PUT invalid payload types, PUT empty body, update validation edge cases, mass assignment security, concurrent operations, or database connection failure.
- **Test dependencies**: tests share database state across the suite (no per-test isolation); `after` hook drops the entire database.

### Activity 5: Invalid MongoDB ObjectId Handling
Inspected `task.routes.js` (GET, PUT, DELETE routes), `errorHandler.js`, `Task.model.js`, and `task.test.js`.
- **GET /api/tasks/:id**: nonexistent ID → `findById` returns `null` → **404**; invalid ID → `CastError` → **400** `{success:false, message:'Invalid ID format'}` caught inside route, never reaching `errorHandler`.
- **PUT /api/tasks/:id**: nonexistent ID → **404**; invalid ID → `CastError` → **400**; payload ValidationError → **400** with messages; mass assignment vulnerability in update handler.
- **DELETE /api/tasks/:id**: nonexistent ID → `findByIdAndDelete` returns `null` → **404**; invalid ID → `CastError` → **400** caught inside route.
- **CastError handling**: All routes catch `CastError` inline and return 400 directly. CastErrors do **not** reach the centralized `errorHandler` middleware.
- **Missing test coverage**: tests cover PUT invalid ID format (test 9) and DELETE nonexistent ID (test 8), but do **not** cover GET nonexistent ID, GET invalid ID format, or PUT nonexistent ID.

## Git & Repository
- Initialize Git repository for version control
- `.gitignore` excludes `node_modules`, `.env`, build outputs, and logs
- Prepare for GitHub remote creation

## Known Limitations
- MongoDB required for full functionality (local or Atlas)
- Frontend requires running backend API server
- No authentication/authorization implemented
- Single-user system (no user accounts)
- Backend CORS allows one exact frontend origin (`FRONTEND_URL`); the frontend must be served from that origin (e.g. `http://localhost:5175`) or browser calls are blocked
- `server` dev script uses `nodemon`; if `nodemon` is not installed, use `npm start` (`node index.js`)
- API test gaps: no coverage for GET nonexistent/invalid ID, PUT nonexistent ID, or PUT payload edge cases (see Activity 5)

## AI Development Experience
This assessment was completed with the assistance of AI coding tools (Cline) for debugging CommonJS/ES-module mismatches, fixing mongoose connection handling in tests, and resolving validation import errors. The core application logic and UI were developed as a standard MERN stack implementation.

### CodeZero Inspection Activities
All five CodeZero activities were read-only inspections and tracing exercises — no application files were modified, no packages installed, and no files created or deleted. CodeZero was used to explore the existing codebase, trace request flows, and document architecture, validation rules, test coverage, and error handling behavior. The genuine findings from those activities are documented in the "AI-Assisted Development — CodeZero Activities" section above.