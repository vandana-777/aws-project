const projectModel = require("../models/projectModel");

// Get All Projects
exports.getAllProjects = async (req, res) => {
    try {
        const results = await projectModel.getAllProjects();

        res.status(200).json({
            success: true,
            totalProjects: results.length,
            data: results
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch projects",
            error: err.message
        });
    }
};

// Add Project
exports.addProject = async (req, res) => {
    try {

        const project = {
            client_id: req.body.client_id,
            project_name: req.body.project_name,
            description: req.body.description,
            deadline: req.body.deadline,
            status: req.body.status
        };

        const result = await projectModel.addProject(project);

        res.status(201).json({
            success: true,
            message: "Project added successfully",
            projectId: result.insertId
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to add project",
            error: err.message
        });
    }
};

// Update Project
exports.updateProject = async (req, res) => {
    try {

        const id = req.params.id;

        const project = {
            client_id: req.body.client_id,
            project_name: req.body.project_name,
            description: req.body.description,
            deadline: req.body.deadline,
            status: req.body.status
        };

        await projectModel.updateProject(id, project);

        res.status(200).json({
            success: true,
            message: "Project updated successfully"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to update project",
            error: err.message
        });
    }
};

// Delete Project
exports.deleteProject = async (req, res) => {
    try {

        const id = req.params.id;

        await projectModel.deleteProject(id);

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to delete project",
            error: err.message
        });
    }
};