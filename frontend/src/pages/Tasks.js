import { useEffect, useState } from "react";
import "../styles/common.css";
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

import { getProjects } from "../services/projectService";

function Tasks() {
  const [projectId, setProjectId] = useState("");
  const [projects, setProjects] = useState([]);

  const [taskName, setTaskName] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
  fetchTasks();
  fetchProjects();
}, []);

  const fetchTasks = async () => {
    try {
        const response = await getTasks();
        setTasks(response.data.data);
    } catch (error) {
        console.error(error);
    }
};

  const fetchProjects = async () => {
    try {
        const response = await getProjects();
        setProjects(response.data.data);
    } catch (error) {
        console.error(error);
    }
};
  const handleEditTask = (task) => {
    setShowForm(true);

    setEditingId(task.id);
    setProjectId(task.project_id);
    setTaskName(task.task_name);
    setAssignedTo(task.assigned_to);
    setPriority(task.priority);
    setStatus(task.status);
    setDueDate(task.due_date.split("T")[0]);
};
  const handleDeleteTask = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmDelete) return;

  try {
    await deleteTask(id);

    alert("Task deleted successfully!");

    fetchTasks();

  } catch (error) {
    console.error(error);

    if (error.response) {
      alert(error.response.data.message);
    } else {
      alert(error.message);
    }
  }
};
  const handleAddTask = async () => {
  try {
    if (editingId) {
      await updateTask(editingId, {
        project_id: projectId,
        task_name: taskName,
        assigned_to: assignedTo,
        priority: priority,
        status: status,
        due_date: dueDate,
      });

      alert("Task updated successfully!");
    } else {
      await addTask({
        project_id: projectId,
        task_name: taskName,
        assigned_to: assignedTo,
        priority: priority,
        status: status,
        due_date: dueDate,
      });

      alert("Task added successfully!");
    }

    setProjectId("");
    setTaskName("");
    setAssignedTo("");
    setPriority("");
    setStatus("");
    setDueDate("");
    setEditingId(null);

    fetchTasks();

  } catch (error) {
    console.error(error);

    if (error.response) {
      alert(error.response.data.message);
    } else {
      alert(error.message);
    }
  }
};
return (
  <div className="page">
    <h2>Task Management</h2>
    <button
    className="btn"
    onClick={() => setShowForm(!showForm)}
>
    + Add Task
</button>

    {showForm && (
       <div
    style={{
      marginBottom: "20px",
      border: "1px solid #ddd",
      padding: "20px",
      borderRadius: "8px",
      background: "#f9f9f9"
    }}
  >

    <select
      value={projectId}
      onChange={(e) => setProjectId(e.target.value)}
    >
      <option value="">Select Project</option>

      {projects.map((project) => (
        <option key={project.id} value={project.id}>
          {project.project_name}
        </option>
      ))}
    </select>

    <input
      type="text"
      placeholder="Task Name"
      value={taskName}
      onChange={(e) => setTaskName(e.target.value)}
    />

    <input
      type="text"
      placeholder="Assigned To"
      value={assignedTo}
      onChange={(e) => setAssignedTo(e.target.value)}
    />

    <select
      value={priority}
      onChange={(e) => setPriority(e.target.value)}
    >
      <option value="">Select Priority</option>
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>

    <select
      value={status}
      onChange={(e) => setStatus(e.target.value)}
    >
      <option value="">Select Status</option>
      <option value="Pending">Pending</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
    </select>

    <input
      type="date"
      value={dueDate}
      onChange={(e) => setDueDate(e.target.value)}
    />

    <button onClick={handleAddTask}
  style={{
    padding: "8px 15px",
    background: "green",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }}
>
  {editingId ? "Update Task" : "Save Task"}
</button>
    

    </div>
    )}

    <table
  border="1"
  cellPadding="10"
  style={{  width: "100%",borderCollapse: "collapse",marginTop: "20px" }}
>
  <thead>
    <tr>
      <th>Project</th>
      <th>Task</th>
      <th>Assigned To</th>
      <th>Priority</th>
      <th>Status</th>
      <th>Due Date</th>
      <th>Actions</th>
    </tr>
  </thead>

  <tbody>
    {tasks.map((task) => (
      <tr key={task.id}>
        <td>{task.project_name}</td>
        <td>{task.task_name}</td>
        <td>{task.assigned_to}</td>
        <td>{task.priority}</td>
        <td>{task.status}</td>
        <td>{task.due_date.split("T")[0]}</td>

        <td>
          <button className="action-btn edit"
          onClick={() => handleEditTask(task)}>
            Edit
          </button>

          {" | "}

          <button className="action-btn delete"
          onClick={() => handleDeleteTask(task.id)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
  </div>
);
}

export default Tasks;