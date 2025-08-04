import Todo from "../models/todoModels.js";
export const createTodo = async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    const userId = req.user?._id || req.user?.id;

    //console.log("Creating new todo for user:", userId);
    //console.log("Todo data:", { title, description, completed });

    const newTodo = await Todo.create({
      title,
      description,
      completed,
      user: userId,
    });

    res.status(201).json({ message: "Todo created", todo: newTodo });
  } catch (error) {
    console.error("Error creating todo:", error);
    res.status(500).json({ message: "Error creating todo", error });
  }
};

export const getTodos = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("userid is ",userId)
    const todos = await Todo.find({ user: userId });   //fetch all todos belong from users
    console.log("todos is ",todos)

    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Error fetching todos", error });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description, completed },
      { new: true }
    );

    res.status(200).json({ message: "Todo updated", todo: updatedTodo });
  } catch (error) {
    res.status(500).json({ message: "Error updating todo", error });
  }
};


export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("id of todo",id)

    await Todo.findByIdAndDelete(id);

    res.status(200).json({ message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting todo", error });
  }
};
