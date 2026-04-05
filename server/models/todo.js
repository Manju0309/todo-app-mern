import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  todo: {
    type: String,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
});

const TodoModel = mongoose.model("todos", todoSchema);

export default TodoModel;
