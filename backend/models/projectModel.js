const db = require("../config/db");

// Get all projects
exports.getAllProjects = async () => {
    const sql = `
        SELECT
            projects.id,
            projects.client_id,
            projects.project_name,
            clients.company_name AS client_name,
            projects.description,
            projects.deadline,
            projects.status
        FROM projects
        JOIN clients
            ON projects.client_id = clients.id
        ORDER BY projects.id DESC
    `;

    const [rows] = await db.query(sql);
    return rows;
};

// Add project
exports.addProject = async (project) => {
    const sql = `
        INSERT INTO projects
        (client_id, project_name, description, deadline, status)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
        project.client_id,
        project.project_name,
        project.description,
        project.deadline,
        project.status
    ]);

    return result;
};

// Update project
exports.updateProject = async (id, project) => {
    const sql = `
        UPDATE projects
        SET
            client_id = ?,
            project_name = ?,
            description = ?,
            deadline = ?,
            status = ?
        WHERE id = ?
    `;

    const [result] = await db.query(sql, [
        project.client_id,
        project.project_name,
        project.description,
        project.deadline,
        project.status,
        id
    ]);

    return result;
};

// Delete project
exports.deleteProject = async (id) => {
    const [result] = await db.query(
        "DELETE FROM projects WHERE id = ?",
        [id]
    );

    return result;
};