# Task Tracker — MERN Stack Application

A premium, full-stack Task Tracker web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js).

![Task Tracker](https://img.shields.io/badge/MERN-Stack-brightgreen?style=for-the-badge) ![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react) ![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-darkgreen?style=for-the-badge&logo=mongodb)

## 🚀 Features

### Core Features (CRUD)
- ✅ **Create** tasks with title, description, priority, status, due date, and tags
- ✅ **View** all tasks with a beautiful card-based UI
- ✅ **Update** tasks inline or via modal form
- ✅ **Delete** tasks with confirmation dialog

### Bonus Features
- 🔍 **Search** tasks by title or description
- 🔄 **Filter** by status (To Do, In Progress, Done) and priority (Low, Medium, High)
- 📊 **Sort** by date, priority, or title (ascending/descending)
- 📈 **Statistics Dashboard** — Live task analytics at a glance
- 🔔 **Toast Notifications** — Visual feedback for all actions
- 🏷️ **Tags** — Categorize tasks with up to 5 custom tags
- 📅 **Due Dates** — Track deadlines with overdue warnings
- 🎯 **Priority System** — Color-coded High/Medium/Low priorities
- 🔄 **Quick Status Toggle** — Click badge to cycle task status
- ✨ **Framer Motion Animations** — Smooth, premium feel
- 🌙 **Dark Glassmorphism Theme** — Modern, premium UI
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile
- ♻️ **Reusable Components** — ConfirmModal, Loader, EmptyState, TaskCard
- 🔐 **Environment Variables** — .env configuration for both client and server

### Technical Highlights
- RESTful API with proper HTTP methods and status codes
- Server-side validation with `express-validator`
- Client-side form validation
- Centralized error handling middleware
- MongoDB aggregation for statistics
- Debounced search
- Axios API layer with base URL from environment variables

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Framer Motion, React Icons, React Toastify |
| **Backend** | Node.js, Express.js, express-validator |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Styling** | Vanilla CSS with Custom Properties |

## 📁 Project Structure

```
colledgeconnect/
├── client/                    # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── taskApi.js     # Axios API layer
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskStats.jsx
│   │   ├── App.jsx            # Main application component
│   │   ├── index.css          # Design system & styles
│   │   └── main.jsx           # Entry point
│   ├── .env                   # Frontend env variables
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                    # Express Backend
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── taskController.js  # CRUD + stats logic
│   ├── middleware/
│   │   └── errorHandler.js    # Error handling
│   ├── models/
│   │   └── Task.js            # Mongoose schema
│   ├── routes/
│   │   └── taskRoutes.js      # API routes + validation
│   ├── .env                   # Backend env variables
│   ├── .env.example
│   ├── package.json
│   └── server.js              # Express entry point
│
├── .gitignore
└── README.md
```

## ⚡ Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (free tier)
- npm

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd colledgeconnect
```

### 2. Setup Backend
```bash
cd server
npm install
```

Create a `.env` file (or copy from `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/tasktracker?retryWrites=true&w=majority
NODE_ENV=development
```

Start the backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd client
npm install
```

Create a `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

### 4. Open the App
Visit `http://localhost:3000` in your browser.

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (with filters/sort) |
| GET | `/api/tasks/:id` | Get a single task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

### Query Parameters (GET /api/tasks)
| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | String | Filter by status (To Do, In Progress, Done) |
| `priority` | String | Filter by priority (Low, Medium, High) |
| `search` | String | Search in title and description |
| `sortBy` | String | Sort field (createdAt, priority, title, dueDate) |
| `order` | String | Sort order (asc, desc) |

## 🌐 Deployment

### Backend — Render
1. Create a new **Web Service** on [Render](https://render.com)
2. Connect your GitHub repo, set root directory to `server`
3. Build Command: `npm install`
4. Start Command: `node server.js`
5. Add environment variables (`MONGO_URI`, `PORT`)

### Frontend — Vercel
1. Import project on [Vercel](https://vercel.com)
2. Set root directory to `client`
3. Framework: Vite
4. Add env variable: `VITE_API_URL=<your-render-backend-url>/api`

## 👨‍💻 Author

**Prince** — Built with ❤️ for COLL-EDGE CONNECT Internship Assignment

## 📄 License

MIT License
