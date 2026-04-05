import express from 'express';
import verifyToken from '../middleware/verifyToken.js';
import TodoModel from '../models/todo.js';

const router = express.Router();

router.post("/create-todo", verifyToken, async (req, res) => {
    const { todo } = req.body;
    const userId = req.userId;

    try {
      const newTodo = new TodoModel({ todo, userId });
      await newTodo.save();
      res.status(200).json({ message: "Todo created successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error creating todo", error });
    }
});
  

router.get("/read-todos", verifyToken, async (req, res) => {
    const userId = req.userId;
    
    try {
        const todos = await TodoModel.find({userId: userId});
        res.status(200).json({ message: "Todo retreived successfully", todos });
    } catch (error) {
        res.status(500).json({ message: "Error creating todo", error });
    }
});

router.patch("/toggle-todo/:id", verifyToken, async (req, res) => {
  try {
    const todo = await TodoModel.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json({ message: "Todo updated" });
  } catch (error) {
    res.status(500).json({ message: "Error toggling todo" });
  }
});
router.patch("/update-todo/:id", verifyToken, async (req, res) => {
  try {
    const { updatedTodo } = req.body;

    console.log("UPDATE BODY:", req.body);
    console.log("TODO ID:", req.params.id);

    if (!updatedTodo || !updatedTodo.trim()) {
      return res.status(400).json({ message: "Todo text is required" });
    }

    const todo = await TodoModel.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    todo.todo = updatedTodo;
    await todo.save();

    res.status(200).json({ message: "Todo updated successfully" });
  } catch (error) {
    console.error("UPDATE ERROR:", error);
    res.status(500).json({ message: "Error updating todo" });
  }
});




router.delete("/delete-todo/:id", verifyToken, async(req, res) => {
    const todoId = req.params.id;

    try {
        await TodoModel.findOneAndDelete({_id: todoId});
        res.status(200).json({ message: "Todo deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error creating todo", error });
    }
});

export { router as todoRouter };
