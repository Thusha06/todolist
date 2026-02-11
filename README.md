# 📝 Todo CRUD App

A modern, full-stack todo application with a React frontend and Node.js/Express backend. Features beautiful UI/UX design, priority levels, completion tracking, and real-time synchronization.

## ✨ Features

- ✅ Create, Read, Update, Delete (CRUD) todos
- 🎯 Set priority levels (Low, Medium, High)
- ☑️ Mark todos as complete/incomplete
- 🎨 Modern, responsive UI with gradient design
- 📱 Mobile-friendly interface
- 🔄 Real-time sync with backend (when available)
- 💾 Fallback to localStorage when backend is unavailable
- 🚀 Fast and intuitive user experience

## 📋 Tech Stack

### Frontend
- React 19
- Modern CSS3 with flexbox and gradients
- Responsive design with mobile support

### Backend
- Node.js with Express.js
- File-based storage (JSON)
- RESTful API endpoints
- CORS enabled for cross-origin requests

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd todo-crud-app
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd backend
npm install
cd ..
```

### Running the Application

#### Option 1: Frontend Only (with localStorage)
```bash
npm start
```
Opens [http://localhost:3000](http://localhost:3000). Todo data will be stored in browser's localStorage.

#### Option 2: Full Stack (Frontend + Backend)

**Terminal 1 - Start Backend:**
```bash
cd backend
npm start
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
npm start
```
Frontend will run on `http://localhost:3000` and automatically connect to the backend.

#### Option 3: Backend Development Mode (Auto-reload)
```bash
cd backend
npm run dev
```
Uses nodemon for automatic server restart on file changes.

## 📚 API Endpoints

### GET /api/todos
Get all todos
```bash
curl http://localhost:5000/api/todos
```

### GET /api/todos/:id
Get a specific todo
```bash
curl http://localhost:5000/api/todos/1234567890
```

### POST /api/todos
Create a new todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Buy groceries","priority":"high"}'
```

### PUT /api/todos/:id
Update a todo
```bash
curl -X PUT http://localhost:5000/api/todos/1234567890 \
  -H "Content-Type: application/json" \
  -d '{"text":"Buy groceries","completed":true}'
```

### DELETE /api/todos/:id
Delete a specific todo
```bash
curl -X DELETE http://localhost:5000/api/todos/1234567890
```

### DELETE /api/todos
Delete all todos
```bash
curl -X DELETE http://localhost:5000/api/todos
```

### GET /api/health
Check server health
```bash
curl http://localhost:5000/api/health
```

## 🗂️ Project Structure

```
todo-crud-app/
├── public/              # Public assets
├── src/                # React frontend
│   ├── components/     # React components
│   │   ├── TodoForm.js
│   │   ├── TodoForm.css
│   │   ├── TodoItem.js
│   │   ├── TodoItem.css
│   │   ├── TodoList.js
│   │   └── TodoList.css
│   ├── App.js          # Main app component
│   ├── App.css         # Main styles
│   ├── index.js        # React entry point
│   └── index.css       # Global styles
├── backend/            # Express.js backend
│   ├── server.js       # API server
│   ├── package.json    # Backend dependencies
│   ├── todos.json      # Data storage
│   └── .gitignore
├── package.json        # Frontend dependencies
└── README.md
```

## 🎨 UI/UX Features

- **Modern Design**: Gradient background with clean card-based layout
- **Responsive**: Works seamlessly on desktop, tablet, and mobile
- **Visual Feedback**: Smooth transitions, hover effects, and loading states
- **Priority Indicators**: Color-coded badges for task priorities
- **Completion Status**: Quick checkboxes to mark todos as done
- **Empty State**: Beautiful empty state with helpful messaging
- **Statistics**: Real-time count of total and completed todos

## 🔧 Development

### Available Scripts

**Frontend:**
```bash
npm start      # Start development server
npm test       # Run tests
npm run build  # Build for production
npm run eject  # Eject from Create React App (irreversible)
```

**Backend:**
```bash
npm start      # Start production server
npm run dev    # Start with auto-reload (nodemon)
```

## 💾 Data Storage

The application supports two storage methods:

1. **Backend Database** (JSON file): When backend is running, all todos are persisted to `backend/todos.json`
2. **Browser localStorage**: When backend is unavailable, todos are stored locally in the browser

The frontend automatically detects which storage method is available and seamlessly switches between them.

## 🐛 Troubleshooting

### Backend not connecting
1. Ensure backend is running: `cd backend && npm start`
2. Check that port 5000 is not in use
3. Frontend will fallback to localStorage automatically

### Port already in use
```bash
# Change backend port
PORT=5001 npm start (in backend folder)

# Update frontend API_URL in src/App.js to http://localhost:5001/api
```

### Dependencies not installed
```bash
npm install
cd backend && npm install
```

## 📦 Building for Production

```bash
# Build frontend
npm run build

# The backend server.js can be deployed as-is
cp -r backend/* /path/to/production/backend/
```

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

---

**Made with ❤️ by Your Name**
