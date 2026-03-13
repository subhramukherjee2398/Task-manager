const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');

// All task routes are protected
router.use(protect);

// Create a new task
router.post('/', createTask);

// Get all tasks for a user (with pagination)
router.get('/', getTasks);

// Update a task
router.put('/:id', updateTask);

// Delete a task (soft delete)
router.delete('/:id', deleteTask);

module.exports = router;
