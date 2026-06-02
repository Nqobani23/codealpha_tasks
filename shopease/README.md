# ShopEase — Full Stack E-Commerce Store

A complete e-commerce application built for CodeAlpha Task 1.

## Features
- Product listing and detail pages
- Shopping cart (add/update/remove)
- User registration and login (JWT auth)
- Order placement and history
- 8 seeded sample products
- Clean responsive UI

## Tech Stack
- **Frontend:** React 18 + Vite + React Router
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL (raw SQL with `pg`)
- **Auth:** JSON Web Tokens (JWT) + bcrypt

## Project Structure
```
shopease/
├── client/          # React frontend
└── server/          # Express backend + SQL schema/seed
```

## Setup

### 1. Database
Create a PostgreSQL database, then run:
```bash
psql -d shopease -f server/db/schema.sql
psql -d shopease -f server/db/seed.sql
```

### 2. Backend
```bash
cd server
cp .env.example .env   # edit DB credentials and JWT_SECRET
npm install
npm run dev
```
Backend runs on `http://localhost:4000`.

### 3. Frontend
```bash
cd client
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST   | /api/auth/register | – | Create account |
| POST   | /api/auth/login    | – | Login, returns JWT |
| GET    | /api/products      | – | List products |
| GET    | /api/products/:id  | – | Product detail |
| GET    | /api/cart          | ✓ | Get user cart |
| POST   | /api/cart          | ✓ | Add item |
| PUT    | /api/cart/:id      | ✓ | Update qty |
| DELETE | /api/cart/:id      | ✓ | Remove item |
| POST   | /api/orders        | ✓ | Place order |
| GET    | /api/orders        | ✓ | Order history |

## Author
Nqobani Mkhwanazi — CodeAlpha Internship
