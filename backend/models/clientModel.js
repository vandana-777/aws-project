const db = require("../config/db");

const addClient = async (clientData) => {
    const sql = `
        INSERT INTO clients
        (company_name, contact_person, email, phone, address)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
        clientData.company_name,
        clientData.contact_person,
        clientData.email,
        clientData.phone,
        clientData.address
    ]);

    return result;
};

const getAllClients = async () => {
    const sql = "SELECT * FROM clients ORDER BY id DESC";

    const [rows] = await db.query(sql);

    return rows;
};

const updateClient = async (id, clientData) => {

    const sql = `
        UPDATE clients
        SET company_name = ?,
            contact_person = ?,
            email = ?,
            phone = ?,
            address = ?
        WHERE id = ?
    `;

    const [result] = await db.query(sql, [
        clientData.company_name,
        clientData.contact_person,
        clientData.email,
        clientData.phone,
        clientData.address,
        id
    ]);

    return result;
};

const deleteClient = async (id) => {

    const sql = "DELETE FROM clients WHERE id = ?";

    const [result] = await db.query(sql, [id]);

    return result;
};

module.exports = {
    addClient,
    getAllClients,
    updateClient,
    deleteClient
};