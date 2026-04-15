# FullStack Auth App

A fully functional full-stack web application with JWT authentication, role-based access control, and a React frontend.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Security | Helmet, CORS, Rate Limiting |

## Features

- **User Authentication** — Register, login, logout with JWT
- **Role-Based Access Control** — `user` and `admin` roles
- **Admin Panel** — View all users, change roles, delete users
- **Protected Routes** — Frontend + backend route guards
- **Performance** — Rate limiting, optimized queries, Vite build
- **Security** — Password hashing, HTTP headers (Helmet), CORS

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/     # authController, usersController
│   │   ├── middleware/      # JWT auth middleware
│   │   ├── models/          # User model
│   │   ├── routes/          # auth, users routes
│   │   └── server.js        # Express entry point
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, ProtectedRoute
│   │   ├── context/         # AuthContext (global state)
│   │   ├── hooks/           # Axios API instance
│   │   ├── pages/           # Login, Register, Dashboard, Admin
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js >= 18
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/level-3-task-1-codeveda.git
cd level-3-task-1-codeveda
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### 3. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`  
Backend runs at `http://localhost:5000`

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/me` | Protected | Get current user |

### Users (Admin only)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users` | Admin | Get all users |
| PATCH | `/api/users/:id/role` | Admin | Update user role |
| DELETE | `/api/users/:id` | Admin | Delete user |

## Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/fullstack_auth
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## Deployment

### Backend (Render / Railway)
1. Set environment variables in your hosting dashboard
2. Set build command: `npm install`
3. Set start command: `npm start`

### Frontend (Vercel / Netlify)
1. Set build command: `npm run build`
2. Set output directory: `dist`
3. Add environment variable: `VITE_API_URL=https://your-backend-url.com`

> Update `vite.config.js` proxy target or use `VITE_API_URL` for production builds.

## Creating an Admin User

After registering, use MongoDB shell or Compass to update a user's role:

```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

Or register with the API directly and pass `"role": "admin"` in the request body.

## License

MIT
