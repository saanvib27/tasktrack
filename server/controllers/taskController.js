import Task from '../models/Task.js';

// Only these fields may be set by the client
const pick = (body = {}) =>
  Object.fromEntries(
    ['title', 'description', 'dueDate', 'completed']
      .filter((key) => body[key] !== undefined)
      .map((key) => [key, body[key]])
  );

export const getTasks = async (req, res) => {
  res.json(await Task.find().sort({ dueDate: 1 }));
};

export const createTask = async (req, res) => {
  res.status(201).json(await Task.create(pick(req.body)));
};

export const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
};
