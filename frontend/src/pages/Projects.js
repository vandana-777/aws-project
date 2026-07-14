import { useEffect, useState } from "react";
import "../styles/common.css";

import {
  getProjects,
  addProject,
  updateProject,
  deleteProject,
} from "../services/projectService";
import { getClients } from "../services/clientService";

function Projects() {
  const [projectName, setProjectName] = useState("");
  const [clientId, setClientId] = useState("");
  const [clients, setClients] = useState([]);
  const [status, setStatus] = useState("");

  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchProjects();
    fetchClients();
}, []);

  const fetchProjects = async () => {
    try {
        const response = await getProjects();
        setProjects(response.data.data);
    } catch (error) {
        console.error(error);
    }
};
  const fetchClients = async () => {
    try {
        const response = await getClients();
        setClients(response.data.data);
    } catch (error) {
        console.error(error);
    }
};
  const handleEditProject = (project) => {
    console.log(project);
    setShowForm(true);

    setEditingId(project.id);
    setProjectName(project.project_name);
    setClientId(project.client_id);
    setDescription(project.description);
    setDeadline(project.deadline.split("T")[0]);
    setStatus(project.status);
};
  const handleDeleteProject = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this project?"
  );

  if (!confirmDelete) return;

  try {
    await deleteProject(id);
    alert("Project deleted successfully!");
    fetchProjects();
  } catch (error) {
    console.error(error);
    alert("Failed to delete project");
  }
};
  const handleAddProject = async () => {
  try {
    if (editingId) {
      await updateProject(editingId, {
        client_id: clientId,
        project_name: projectName,
        description: description,
        deadline: deadline,
        status: status,
      });
   } else {
      await addProject({
        client_id: clientId,
        project_name: projectName,
        description: description,
        deadline: deadline,
        status: status,
     });
}

    if (editingId) {
      alert("Project updated successfully!");
    } else {
      alert("Project added successfully!");
    }

    setProjectName("");
    setDescription("");
    setDeadline("");
    setStatus("");

    setClientId("");
    setEditingId(null);

    fetchProjects();

  } catch (error) {
  console.error(error);

  if (error.response) {
    alert(error.response.data.message);
    console.log(error.response.data);
  } else {
    alert(error.message);
  }
}
  }

  return (
    <div className="page">
      <h2>Projects Management</h2>

      <button
      className="btn"
      onClick={() => setShowForm(!showForm)}
      >
        + Add Project
      </button>

      {showForm && (
        <>

      <input
        type="text"
        placeholder="Project Name"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
      />

      <select
        value={clientId}
        onChange={(e) => setClientId(e.target.value)}
   >
        <option value="">Select Client</option>

        {clients.map((client) => (
          <option key={client.id} value={client.id}>
            {client.company_name}
         </option>
     ))}
      </select>  

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Select Status</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <button onClick={handleAddProject}
    style={{
        padding: "8px 15px",
        background: "green",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer"
    }}
>
    {editingId ? "Update Project" : "Save Project"}
</button>
  
      
    </>
      )}

      <table border="1" cellPadding="10" style={{ width: "100%" , borderCollapse: "collapse", marginTop: "20px"}}>
        <thead>
          <tr>
            <th>Project</th>
            <th>Client</th>
            <th>Description</th>
            <th>Deadline</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
                <td>{project.project_name}</td>
                <td>{project.client_name}</td>
                <td>{project.description}</td>
               <td>{project.deadline.split("T")[0]}</td>
                <td>{project.status}</td>
                <td>
                  <button className="action-btn edit"
                  onClick={() => handleEditProject(project)}>
                    Edit
                  </button>

                  {" | "}

                  <button className="action-btn delete"
                  onClick={() => handleDeleteProject(project.id)}>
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

export default Projects;