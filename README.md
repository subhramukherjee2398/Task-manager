# Task Manager Application

A modern full-stack Task Manager application built with **Express.js**, **React**, **Vite**, **Tailwind CSS**, **MongoDB**, and **JWT Authentication**.

## Features

- ✅ User Authentication (Sign up, Login, Logout) with JWT
- ✅ HTTP-only cookies for secure token storage
- ✅ Create, Read, Update, Delete tasks
- ✅ Task status management (Pending, Ongoing, Completed)
- ✅ Search tasks by title
- ✅ Filter tasks by status
- ✅ Pagination support
- ✅ Task statistics dashboard
- ✅ Soft delete for tasks
- ✅ Modern React with Vite for fast development
- ✅ Beautiful UI with Tailwind CSS
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose ODM
- ✅ Auto-restart with nodemon during development
- ✅ Redux Toolkit for state management
- ✅ Responsive design

## Prerequisites

- Node.js (v16 or higher)
- npm
- MongoDB Atlas connection string (configured in .env)

## Project Structure

```
Task-Manager/
├── backend/                    # Express.js backend
│   ├── controllers/            # Request handlers (MVC pattern)
│   │   ├── taskController.js   # Task CRUD operations
│   │   └── userController.js   # User/Auth operations
│   ├── middleware/             # Custom middleware
│   │   └── auth.js             # JWT authentication
│   ├── models/                 # Mongoose schemas
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/                 # Route definitions
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   └── users.js
│   ├── server.js               # Main server file
│   ├── .env                    # Environment variables
│   └── package.json
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── auth/           # Auth pages (Login, Register)
│   │   │   ├── tasks/          # Task pages (TaskList, TaskItem, TaskForm)
│   │   │   ├── Home.jsx
│   │   │   └── index.js
│   │   ├── store/              # Redux store
│   │   │   ├── slices/         # Redux slices
│   │   │   │   ├── authSlice.js
│   │   │   │   └── tasksSlice.js
│   │   │   └── index.js
│   │   ├── api.js              # Axios instance
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # Entry point
│   │   └── index.css           # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── package.json                # Root package.json
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Task-Manager
```

2. Install all dependencies:
```bash
npm run install-all
```

3. Configure environment variables:
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your-super-secret-jwt-key-change-in-production-12345
NODE_ENV=development
```

## Running the Application

### Development Mode

Run both frontend and backend concurrently:
```bash
npm run dev
```

Or run them separately:
```bash
# Backend (in one terminal)
npm run dev:backend

# Frontend (in another terminal)
npm run dev:frontend
```

### Production Mode

```bash
# Build frontend
npm run build

# Start backend (serves frontend static files)
npm start
```

## API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/api/auth/logout` | Logout user | Yes |
| GET | `/api/auth/me` | Get current user | Yes |
| PUT | `/api/auth/profile` | Update profile | Yes |
| PUT | `/api/auth/password` | Update password | Yes |

### Tasks

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tasks` | Get all tasks (paginated) | Yes |
| GET | `/api/tasks?search=query` | Search tasks by title | Yes |
| GET | `/api/tasks?status=pending` | Filter by status | Yes |
| GET | `/api/tasks/stats` | Get task statistics | Yes |
| GET | `/api/tasks/:id` | Get single task by ID | Yes |
| POST | `/api/tasks` | Create new task | Yes |
| PUT | `/api/tasks/:id` | Update task | Yes |
| PATCH | `/api/tasks/:id/status` | Update task status | Yes |
| PATCH | `/api/tasks/:id/complete` | Mark task as completed | Yes |
| DELETE | `/api/tasks/:id` | Delete task (soft delete) | Yes |

### Query Parameters for GET /api/tasks

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term for task title
- `status` - Filter by status (pending, ongoing, completed)

## Task Data Structure

```javascript
{
  id: ObjectId,
  title: String,           // 3-100 characters
  description: String,     // min 10 characters
  status: String,          // 'pending' | 'ongoing' | 'completed'
  createdBy: ObjectId,     // Reference to User
  createdAt: Date,
  updatedAt: Date,
  deletedAt: Date | null   // Soft delete timestamp
}
```

## Technologies Used

### Backend
- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **cookie-parser** - Cookie handling
- **cors** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **Vite** - Build tool
- **Tailwind CSS** - Styling

## License

ISC
