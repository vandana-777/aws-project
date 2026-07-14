const db = require("../config/db");

// Get all tasks
exports.getAllTasks = async () => {
  const sql = `
    SELECT
      tasks.id,
      tasks.project_id,
      projects.project_name,
      tasks.task_name,
      tasks.assigned_to,
      tasks.priority,
      tasks.status,
      tasks.due_date
    FROM tasks
    JOIN projects
      ON tasks.project_id = projects.id
    ORDER BY tasks.id DESC
  `;

  const [rows] = await db.query(sql);
  return rows;
};

// Add task
exports.addTask = async (task) => {
  const sql = `
    INSERT INTO tasks
    (project_id, task_name, assigned_to, priority, status, due_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const [result] = await db.query(sql, [
    task.project_id,
    task.task_name,
    task.assigned_to,
    task.priority,
    task.status,
    task.due_date,
  ]);

  return result;
};

// Update task
exports.updateTask = async (id, task) => {
  const sql = `
    UPDATE tasks
    SET
      project_id = ?,
      task_name = ?,
      assigned_to = ?,
      priority = ?,
      status = ?,
      due_date = ?
    WHERE id = ?
  `;

  const [result] = await db.query(sql, [
    task.project_id,
    task.task_name,
    task.assigned_to,
    task.priority,
    task.status,
    task.due_date,
    id,
  ]);

  return result;
};

// Delete task
exports.deleteTask = async (id) => {
  const [result] = await db.query(
    "DELETE FROM tasks WHERE id = ?",
    [id]
  );

  return result;
};