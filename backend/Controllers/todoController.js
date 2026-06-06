const Todo = require("../models/todoModel");


exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user?.id || null });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const todo = await Todo.create({
      title,
      userId: req.user?.id || null,
    });

    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.deleteTodo = async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};