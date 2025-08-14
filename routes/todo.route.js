const express = require("express");
const router = express.Router();
const Todo = require("../models/todo.model");

// Get all todos
router.get("/all", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json({ todos });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new todo
router.post("/create", async (req, res) => {
  try {
    const todo = new Todo({
      task: req.body.task,
      status: false
    });
    const newTodo = await todo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update todo status
router.put("/update/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    todo.status = !todo.status;
    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a single todo
router.delete("/delete/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Filter todos
router.get("/filter", async (req, res) => {
  try {
    const filter = req.query.filter;
    let todos;
    if (filter === "active") {
      todos = await Todo.find({ status: false });
    } else if (filter === "completed") {
      todos = await Todo.find({ status: true });
    } else {
      todos = await Todo.find();
    }
    res.json({ todos });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Clear all completed todos
router.delete("/clear", async (req, res) => {
  try {
    const result = await Todo.deleteMany({ status: true });
    res.json({ message: `Deleted ${result.deletedCount} completed todos` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;