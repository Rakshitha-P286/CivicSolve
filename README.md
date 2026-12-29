# CivicSolve

CivicSolve is a civic issue-reporting web application prototype. Residents can create accounts, report local issues with a category and location, view the issues they have submitted, and access an assignment dashboard where issues can be assigned to a college.

> **Prototype note:** The repository contains a basic issue-management workflow. It does not currently demonstrate verified integrations with municipal authorities, public grievance systems, geospatial services, or official government workflows. Issue assignment to a college is an application-level field, not proof that an institution has accepted or resolved a complaint.

## Current features

- User registration and login using a Node.js/Express backend.
- Password hashing with bcryptjs and token-based authentication using JSON Web Tokens.
- MongoDB persistence through Mongoose.
- Issue reporting with title, description, category, and location.
- A user's own issue list.
- An assignment view that can assign an issue to a college and update its status.
- Issue status values defined in the data model: Reported, Assigned, In Progress, Resolved, and Rejected.

## Technology

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, React Router 7 |
| Styling | Tailwind CSS 4 |
| HTTP client | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | bcryptjs, JSON Web Tokens |

## Repository structure

```text
.
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── issueController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── issue.js
│   │   └── user.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── issueRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── ReportIssue.jsx
    │   │   ├── MyIssues.jsx
    │   │   └── AssignIssue.jsx
    │   ├── services/
    │   │   └── api.js
    │   └── App.jsx
    └── package.json
```

## Run locally

Prerequisites:
- Node.js and npm
- A MongoDB database (local MongoDB or a managed MongoDB deployment)

### 1. Configure the backend

Open a terminal:

```bash
cd backend
npm install
```

Create a private `.env` file in the backend directory with your own values:

```env
PORT=5000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<generate-a-long-random-secret>
```

Do not copy credentials from tracked repository files. Do not commit `.env`, database passwords, or JWT secrets. If any real credential has ever been committed or published, rotate it before using the deployment.

Start the backend:

```bash
npm run dev
```

The backend defaults to port 5000. The root route `GET /` returns a basic service message.

### 2. Configure and start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local development URL (normally `http://localhost:5173`).

The current frontend Axios client has a hosted backend URL configured directly in `frontend/src/services/api.js`. For a fully local setup, change that base URL to your local backend origin before starting the frontend. This README does not change that application configuration.

## Main application routes

The React router currently defines these pages:

| Route | Page |
|---|---|
| `/` | Home |
| `/register` | Registration |
| `/login` | Login |
| `/dashboard` | Dashboard |
| `/report-issue` | Report an issue |
| `/my-issues` | View the current user's issues |
| `/assign-issue` | Issue assignment dashboard |

## Backend API groups

The Express server mounts:
- `/api/auth` for authentication routes.
- `/api/issues` for issue-management routes.

See `backend/routes/` and `backend/controllers/` for the route handlers and request/response behavior.

## Security and operational notes

- Use a unique, randomly generated JWT secret in each environment.
- Keep MongoDB credentials in private environment variables, not source files or example files.
- Restrict database network access and use a database account with only the permissions the application needs.
- Review authentication and authorization checks before exposing assignment or all-issues endpoints to untrusted users.
- The current backend request logger prints request bodies. Review and remove sensitive fields from logs before handling real user data.
- The application handles potentially sensitive location and account information. Use synthetic data during development and obtain appropriate permission before storing real reports.

## Known limitations

- The repository does not document automated backend or frontend test suites.
- The frontend API URL is currently hard-coded in the Axios service module.
- The backend's all-issues and assignment workflow should be reviewed for role-based authorization before production use.
- The project does not show a verified municipal integration, official case tracking, or real-world resolution workflow.
- A displayed issue status is application data and is not independently verified.

## Contributing

Issues and pull requests are welcome. Include reproduction steps and explain how a change was tested. Do not include real resident details, precise private addresses, database credentials, or authentication secrets in commits.

## License

No license file was present in the repository when this README was prepared. Unless a license is added, standard copyright applies and reuse permissions are not explicitly granted.
