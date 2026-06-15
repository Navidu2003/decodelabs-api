# DecodeLabs Backend API 🚀
> Project 2 — Full Stack Industrial Training | Batch 2026

A production-grade REST API built with **Node.js + Express**, featuring JWT authentication, input validation, rate limiting, role-based access control, and a clean layered architecture.

---

## 🏗️ Project Structure

```
decodelabs-api/
├── config/
│   └── index.js              # Centralized environment config
├── src/
│   ├── server.js             # Entry point (starts HTTP server)
│   ├── app.js                # Express app setup (middleware, routes)
│   ├── controllers/
│   │   ├── authController.js # Register, Login, GetMe
│   │   ├── postController.js # Full CRUD for Posts
│   │   └── userController.js # User listing & admin management
│   ├── middleware/
│   │   ├── auth.js           # JWT authenticate + RBAC authorize
│   │   └── errorHandler.js   # Global error handler
│   ├── models/
│   │   └── store.js          # In-memory data store (swap for DB)
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── postRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── jwt.js            # Token sign/verify helpers
│   │   └── response.js       # Standardized JSON response helpers
│   └── validators/
│       ├── authValidator.js  # express-validator rules for auth
│       └── postValidator.js  # express-validator rules for posts
├── .env.example              # Copy to .env and configure
├── .gitignore
├── package.json
└── README.md
```

---

## ⚡ Quick Start

### 1. Prerequisites
- **Node.js v18+** — [Download here](https://nodejs.org/)
- **npm** (comes with Node)

### 2. Clone & Install

```bash
# If using git
git clone <your-repo-url>
cd decodelabs-api

# Install all dependencies
npm install
```

### 3. Configure Environment

```bash
# Copy the example env file
cp .env.example .env

# Open .env and set your values (especially JWT_SECRET in production)
```

`.env` contents:
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_long_random_secret_here
JWT_EXPIRES_IN=7d
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### 4. Run the Server

```bash
# Development (auto-restarts on file changes)
npm run dev

# Production
npm start
```

The API will be live at: **http://localhost:5000**

---

## 📡 API Endpoints

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server status |
| GET | `/api` | Endpoint directory |

### 🔐 Auth  `/api/auth`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/register` | Public | Create account |
| POST | `/login` | Public | Login, get JWT |
| GET | `/me` | 🔒 Private | Get own profile |

### 📝 Posts  `/api/posts`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | List posts (paginated) |
| GET | `/:id` | Public | Get single post |
| POST | `/` | 🔒 Private | Create post |
| PUT | `/:id` | 🔒 Owner/Admin | Update post |
| DELETE | `/:id` | 🔒 Owner/Admin | Delete post |

> Query params for GET `/`: `?page=1&limit=10&tag=nodejs`

### 👥 Users  `/api/users`
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | List all users |
| GET | `/:id` | Public | Get user profile |
| DELETE | `/:id` | 🔒 Admin only | Remove user |

---

## 🔑 Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

**Flow:**
1. Register → `POST /api/auth/register`
2. Login → `POST /api/auth/login` → receive `token`
3. Use `token` in subsequent protected requests

---

## 📋 Example Requests

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Dev",
    "email": "alice@example.com",
    "password": "SecurePass1"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@example.com",
    "password": "SecurePass1"
  }'
```

### Create a Post (authenticated)
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "title": "My First API Post",
    "content": "This API was built with DecodeLabs Project 2!",
    "tags": ["nodejs", "api", "decodelabs"]
  }'
```

---

## 🚀 Deployment

### Deploy to Railway (Recommended — free)

1. Push your code to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Add environment variables in Railway dashboard (same as `.env`)
4. Railway auto-detects Node.js and deploys!

### Deploy to Render

1. Push to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect repo, set **Build Command**: `npm install`, **Start Command**: `npm start`
4. Add environment variables

### Deploy to Vercel (Serverless)

```bash
npm install -g vercel
vercel
```
Add a `vercel.json`:
```json
{
  "version": 2,
  "builds": [{ "src": "src/server.js", "use": "@vercel/node" }],
  "routes": [{ "src": "/(.*)", "dest": "src/server.js" }]
}
```

---

## 🔒 Security Features

- **Helmet** — sets 11 security-related HTTP headers
- **bcrypt (12 rounds)** — industry-standard password hashing
- **JWT** — stateless, signed authentication tokens
- **Rate Limiting** — 100 requests / 15 min per IP
- **Input Validation** — all inputs sanitized and validated before processing
- **CORS** — only configured origins allowed
- **No password leakage** — passwords never returned in any response
- **Consistent error messages** — login failures don't reveal whether email exists

---

## 🔄 Swapping to a Real Database

The `src/models/store.js` file is the only place that needs changing.

Replace the array operations in controllers with:
- **MongoDB** via `mongoose`
- **PostgreSQL** via `pg` or `prisma`
- **SQLite** via `better-sqlite3` (great for local dev)

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| express | Web framework |
| helmet | Security headers |
| cors | Cross-origin resource sharing |
| morgan | HTTP request logger |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT sign & verify |
| express-validator | Input validation & sanitization |
| express-rate-limit | API rate limiting |
| uuid | Unique ID generation |
| dotenv | Environment variable loading |
| nodemon (dev) | Auto-restart on file change |

---

*Built with ❤️ for DecodeLabs Full Stack Training — Batch 2026*
