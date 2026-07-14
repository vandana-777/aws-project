const clientModel = require("../models/clientModel");

const addClient = async (req, res) => {
    try {
        const clientData = {
            company_name: req.body.company_name,
            contact_person: req.body.contact_person,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address
        };

        const result = await clientModel.addClient(clientData);

        res.status(201).json({
            success: true,
            message: "Client added successfully",
            clientId: result.insertId
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to add client",
            error: err.message
        });
    }
};

const getAllClients = async (req, res) => {
    try {
        const results = await clientModel.getAllClients();

        res.status(200).json({
            success: true,
            totalClients: results.length,
            data: results
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch clients",
            error: err.message
        });
    }
};

const updateClient = async (req, res) => {
    try {
        const id = req.params.id;

        const clientData = {
            company_name: req.body.company_name,
            contact_person: req.body.contact_person,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address
        };

        await clientModel.updateClient(id, clientData);

        res.status(200).json({
            success: true,
            message: "Client updated successfully"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to update client",
            error: err.message
        });
    }
};

const deleteClient = async (req, res) => {
    try {
        const id = req.params.id;

        await clientModel.deleteClient(id);

        res.status(200).json({
            success: true,
            message: "Client deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Failed to delete client",
            error: err.message
        });
    }
};

module.exports = {
    addClient,
    getAllClients,
    updateClient,
    deleteClient
};