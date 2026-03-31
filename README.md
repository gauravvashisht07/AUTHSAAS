# 🔐 AuthSaaS — Full Stack Auth Platform

A production-ready Full Stack SaaS Authentication project built with **React**, **Node.js/Express**, **MongoDB**, **Tailwind CSS**, and **JWT** — featuring role-based access control and a stunning dark dashboard UI.

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS v3, Framer Motion, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Icons | Lucide React |

---

## 📁 Project Structure

```
authsaas/
├── backend/
│   ├── models/User.js          # Mongoose User model
│   ├── middleware/auth.js      # JWT protect + authorize middleware
│   ├── routes/auth.js          # Register, Login, /me
│   ├── routes/protected.js     # Dashboard, Admin (role-gated)
│   ├── server.js               # Express app + MongoDB connection
│   └── .env                    # Secrets (MONGO_URI, JWT_SECRET)
│
└── frontend/
    └── src/
        ├── contexts/AuthContext.jsx   # JWT state management
        ├── components/
        │   ├── Sidebar.jsx            # Collapsible sidebar
        │   ├── Navbar.jsx             # Top bar + notifications
        │   ├── StatCard.jsx           # Animated metric cards
        │   └── ProtectedRoute.jsx     # Route guards
        └── pages/
            ├── Landing.jsx            # Marketing landing page
            ├── Login.jsx              # Login form
            ├── Register.jsx           # Register + role selection
            ├── Dashboard.jsx          # Main dashboard with charts
            └── AdminPanel.jsx         # Admin user management
```

---

## 🚀 Getting Started

### 1. Clone & Setup

```bash
cd e:\ANTIGRAVITY\authsaas
```

### 2. Backend Setup

```bash
cd backend
# Edit .env and add your MongoDB URI:
# MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/authsaas

npm install
npm run dev
# ✅ Server runs at http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# ✅ App runs at http://localhost:5173
```

---

## 🔑 API Endpoints

### Auth Routes (`/api/auth`)

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| `POST` | `/register` | Create user account | Public |
| `POST` | `/login` | Login + get JWT | Public |
| `GET` | `/me` | Get current user | ✅ Required |

### Protected Routes (`/api/protected`)

| Method | Route | Description | Role |
|--------|-------|-------------|------|
| `GET` | `/dashboard` | Dashboard stats & charts | user/admin |
| `GET` | `/admin` | All users list | admin only |
| `DELETE` | `/admin/users/:id` | Delete user | admin only |
| `PATCH` | `/admin/users/:id/role` | Toggle user role | admin only |

---

## 🎨 Features

- **Dark Neon Dashboard UI** — Inspired by modern SaaS apps
- **JWT Auth Flow** — Register → Login → JWT → Protected Access
- **Role-Based Access Control** — `user` and `admin` roles
- **Admin Panel** — View, delete, and promote users
- **Area + Donut Charts** — Revenue and role distribution charts
- **Animated Stat Cards** — Number counter animations
- **Collapsible Sidebar** — Smooth Framer Motion collapse
- **Password Hashing** — bcryptjs with salt rounds: 12
- **Auto-refresh Token** — Stored in `localStorage`, verified on mount

---

## 🔒 Security Notes

- Passwords are **never stored in plain text** — bcrypt hashed
- JWT secret is stored in `.env` — **never commit .env**
- Routes are protected at the middleware level
- Role checks happen server-side — cannot be bypassed from frontend

---

## 📦 Environment Variables

### Backend `.env`

```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

---

## 🌐 Deployment

| Service | Platform |
|---------|---------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Deploy Frontend to Vercel
```bash
cd frontend && npm run build
# Upload dist/ folder to Vercel or connect the GitHub repo
```

### Deploy Backend to Render
- Create a new **Web Service** on Render
- Set root directory to `backend/`
- Add all `.env` variables in Render dashboard
- Build command: `npm install`
- Start command: `npm start`
"# AUTHSAAS" 
