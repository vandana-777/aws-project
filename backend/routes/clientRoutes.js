const express = require("express");
const router = express.Router();

const clientController = require("../controllers/clientController");

// Add Client
router.post("/", clientController.addClient);

// Get All Clients
router.get("/", clientController.getAllClients);

// Update Client
router.put("/:id", clientController.updateClient);

// Delete Client
router.delete("/:id", clientController.deleteClient);

module.exports = router;