import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  const task = await Task.create({
    title,
    description,
    user: req.user._id,
  });

  res.status(201).json(task);
};
export const getTasks = async (req, res) => {
  const tasks = await Task.find({
    user: req.user._id,
  });

  res.json(tasks);
};
export const updateTask = async (
  req,
  res
) => {
  const task = await Task.findById(
    req.params.id
  );

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  if (
    task.user.toString() !==
    req.user._id.toString()
  ) {
    return res.status(403).json({
      message: "Access denied",
    });
  }

  task.title =
    req.body.title || task.title;

  task.description =
    req.body.description ||
    task.description;

  await task.save();

  res.json(task);
};
export const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  // Check if task exists
  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  // Check task ownership
  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      message: "Access denied",
    });
  }

  await task.deleteOne();

  res.json({
    message: "Task deleted successfully",
  });
};
export const toggleTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      message: "Access denied",
    });
  }

  // Toggle completed status
  task.completed = !task.completed;

  await task.save();

  res.json(task);
};