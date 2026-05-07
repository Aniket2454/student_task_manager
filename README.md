# Student Task Manager

A full-stack web application where students can register, log in, add and manage tasks with due dates, and view a personal dashboard.

Built as the final project during a 2-month Full Stack Web Development internship at **Codec Technologies Pvt. Ltd., Mumbai**.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Bootstrap 5, Vanilla JavaScript (ES6+) |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Authentication | JWT (JSON Web Tokens) + bcrypt |
| Deployment | Heroku (backend) + Netlify (frontend) |
| CI/CD | GitHub Actions |
| Testing | Jest + Supertest |

---

## Features

- Student registration with name, email, and password (bcrypt hashed)
- Secure login — returns JWT token
- Protected dashboard — accessible only with valid JWT
- Add new task — title, description, due date
- View all tasks in a responsive card grid
- Toggle task status — Pending / Completed
- Delete task with confirmation
- Filter tasks — All / Pending / Completed
- Sort tasks by due date
- Overdue task highlighting (red border + warning)
- Toast notifications for all user actions
- Fully responsive — mobile and desktop
- Auto-login if token already stored

---

## Project Structure

```
student-task-manager/
├── client/
│   └── index.html          # Complete frontend (HTML + CSS + JS)
├── server/
│   ├── models/
│   │   ├── User.js         # Mongoose User schema
│   │   └── Task.js         # Mongoose Task schema
│   ├── routes/
│   │   ├── auth.js         # POST /api/auth/register, /api/auth/login
│   │   └── tasks.js        # GET/POST/PUT/DELETE /api/tasks
│   ├── middleware/
│   │   └── auth.js         # JWT verification middleware
│   ├── tests/
│   │   └── api.test.js     # Jest + Supertest tests
│   ├── server.js           # Express app entry point
│   ├── package.json
│   ├── .env.example        # Environment variable template
│   └── Procfile            # Heroku deployment
└── .github/
    └── workflows/
        └── ci.yml          # GitHub Actions CI pipeline
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/health | No | Health check |
| POST | /api/auth/register | No | Register new student |
| POST | /api/auth/login | No | Login — returns JWT |
| GET | /api/tasks | JWT | Get all tasks for logged-in user |
| POST | /api/tasks | JWT | Create a new task |
| PUT | /api/tasks/:id | JWT | Update task status |
| DELETE | /api/tasks/:id | JWT | Delete a task |

---

## Database Schema

**users collection**
```
_id, name, email, password_hash, createdAt, updatedAt
```

**tasks collection**
```
_id, userId (ref: User), title, description, dueDate, status (Pending/Completed), createdAt, updatedAt
```

---

## Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier)
- Git

### Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Fill in your MONGO_URI and JWT_SECRET in .env
npm run dev
```

### Frontend Setup

Open `client/index.html` using VS Code Live Server extension.

Update `API_BASE` in `client/index.html`:
```js
const API_BASE = 'http://localhost:5000/api';  // local development
```

### Run Tests

```bash
cd server
npm test
```

---

## Deployment

### Backend → Heroku

```bash
heroku create your-app-name
heroku config:set MONGO_URI="your_mongodb_atlas_uri"
heroku config:set JWT_SECRET="your_jwt_secret"
heroku config:set NODE_ENV="production"
git subtree push --prefix server heroku main
```

### Frontend → Netlify

1. Update `API_BASE` in `client/index.html` to your Heroku URL
2. Push to GitHub
3. Connect repo on Netlify → set publish directory to `client`
4. Deploy

---

## Internship Details

- **Intern:** Aniket Anil Jagtap (Roll No. TE2023)
- **Organization:** Codec Technologies Pvt. Ltd., Mumbai
- **Domain:** Full Stack Web Development
- **Duration:** 06 January 2026 – 06 March 2026
- **Supervisor:** Dr. Anurag Shrivastava

---

## License

This project was developed for educational purposes as part of an internship program.
