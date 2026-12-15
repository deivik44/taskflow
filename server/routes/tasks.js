const router = require('express').Router();
const Task = require('../models/Task');

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// GET /api/tasks?status=todo|done
router.get('/', wrap(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  res.json(await Task.find(filter).sort({ createdAt: -1 }));
}));

// POST /api/tasks
router.post('/', wrap(async (req, res) => {
  const { title, priority, dueDate } = req.body;
  res.status(201).json(await Task.create({ title, priority, dueDate: dueDate || undefined }));
}));

// PUT /api/tasks/:id
router.put('/:id', wrap(async (req, res) => {
  const { title, priority, status, dueDate } = req.body;
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { title, priority, status, dueDate },
    { new: true, runValidators: true, omitUndefined: true }
  );
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
}));

// DELETE /api/tasks/:id
router.delete('/:id', wrap(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json({ message: 'Task deleted' });
}));

module.exports = router;
