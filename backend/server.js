const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Data storage file
const DATA_FILE = path.join(__dirname, "todos.json");

// Initialize todos.json if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// Helper functions
const readTodos = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading todos:", error);
    return [];
  }
};

const writeTodos = (todos) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
    return true;
  } catch (error) {
    console.error("Error writing todos:", error);
    return false;
  }
};

// Routes

// GET all todos
app.get("/api/todos", (req, res) => {
  try {
    const todos = readTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

// GET a single todo
app.get("/api/todos/:id", (req, res) => {
  try {
    const todos = readTodos();
    const todo = todos.find((t) => t.id === parseInt(req.params.id));
    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch todo" });
  }
});

// POST create a new todo
app.post("/api/todos", (req, res) => {
  try {
    const { text, priority = "medium", completed = false } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Todo text is required" });
    }

    const todos = readTodos();
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      priority,
      completed,
      createdAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    writeTodos(todos);

    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: "Failed to create todo" });
  }
});

// PUT update a todo
app.put("/api/todos/:id", (req, res) => {
  try {
    const { text, priority, completed } = req.body;
    const todos = readTodos();
    const todoIndex = todos.findIndex((t) => t.id === parseInt(req.params.id));

    if (todoIndex === -1) {
      return res.status(404).json({ error: "Todo not found" });
    }

    const todo = todos[todoIndex];

    if (text !== undefined) todo.text = text.trim();
    if (priority !== undefined) todo.priority = priority;
    if (completed !== undefined) todo.completed = completed;
    todo.updatedAt = new Date().toISOString();

    writeTodos(todos);
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: "Failed to update todo" });
  }
});

// DELETE a todo
app.delete("/api/todos/:id", (req, res) => {
  try {
    const todos = readTodos();
    const filteredTodos = todos.filter(
      (t) => t.id !== parseInt(req.params.id)
    );

    if (todos.length === filteredTodos.length) {
      return res.status(404).json({ error: "Todo not found" });
    }

    writeTodos(filteredTodos);
    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

// DELETE all todos
app.delete("/api/todos", (req, res) => {
  try {
    writeTodos([]);
    res.json({ message: "All todos deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete todos" });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server is running on http://localhost:${PORT}`);
  console.log(`📝 API endpoints:`);
  console.log(`   GET    /api/todos - Get all todos`);
  console.log(`   GET    /api/todos/:id - Get a single todo`);
  console.log(`   POST   /api/todos - Create a new todo`);
  console.log(`   PUT    /api/todos/:id - Update a todo`);
  console.log(`   DELETE /api/todos/:id - Delete a todo`);
  console.log(`   DELETE /api/todos - Delete all todos`);
  console.log(`   GET    /api/health - Health check`);
});
