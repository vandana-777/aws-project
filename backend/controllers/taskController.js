const taskModel = require("../models/taskModel");

// Get all tasks
exports.getTasks = async (req, res) => {
  try {
    const results = await taskModel.getAllTasks();

    res.status(200).json({
      success: true,
      totalTasks: results.length,
      data: results,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Add task
exports.addTask = async (req, res) => {
  try {
    await taskModel.addTask(req.body);

    res.status(201).json({
      success: true,
      message: "Task added successfully",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Update task
exports.updateTask = async (req, res) => {
  try {
    await taskModel.updateTask(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete task
exports.deleteTask = async (req, res) => {
  try {
    await taskModel.deleteTask(req.params.id);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};