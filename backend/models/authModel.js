const db = require("../config/db");

// Find user by email
exports.findUserByEmail = async (email) => {
    const [rows] = await db.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows;
};

// Create new user
exports.createUser = async (name, email, password, role) => {
    const [result] = await db.query(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
        [name, email, password, role]
    );

    return result;
};

// Find user by role and email
exports.findUserByRoleAndEmail = async (email, role) => {
    const [rows] = await db.query(
        "SELECT * FROM users WHERE email = ? AND role = ?",
        [email, role]
    );

    return rows;
};