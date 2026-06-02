# TaskFlow — Full Stack Project Management Tool

A Trello-style project management app built for CodeAlpha Task 3.

## Features
- User registration & login (JWT)
- Create, view, and delete projects
- Kanban-style task board (To Do / In Progress / Done)
- Create tasks within projects
- Assign tasks to project members
- Comment on tasks
- Move tasks between columns

## Tech Stack
- **Frontend:** React 18 + Vite + React Router
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Auth:** JWT + bcrypt

## Project Structure
```
taskflow/
├── client/
└── server/
```

## Setup

### Database
```bash
psql -d taskflow -f server/db/schema.sql
psql -d taskflow -f server/db/seed.sql
```

### Backend
```bash
cd server
cp .env.example .env   # edit DB credentials and JWT_SECRET
npm install
npm run dev            # http://localhost:4001
```

### Frontend
```bash
cd client
npm install
npm run dev            # http://localhost:5174
```

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST   | /api/auth/register | – | Create user |
| POST   | /api/auth/login    | – | Login |
| GET    | /api/users         | ✓ | List users (for assignment) |
| GET    | /api/projects      | ✓ | List my projects |
| POST   | /api/projects      | ✓ | Create project |
| GET    | /api/projects/:id  | ✓ | Project with tasks |
| DELETE | /api/projects/:id  | ✓ | Delete project |
| POST   | /api/projects/:id/tasks | ✓ | Add task |
| PUT    | /api/tasks/:id     | ✓ | Update task (status, title, assignee) |
| DELETE | /api/tasks/:id     | ✓ | Delete task |
| GET    | /api/tasks/:id/comments | ✓ | List comments |
| POST   | /api/tasks/:id/comments | ✓ | Add comment |

## Author
Nqobani Mkhwanazi — CodeAlpha Internship
