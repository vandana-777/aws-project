const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authModel = require("../models/authModel");

// Employee Signup
exports.signup = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        const existingUser = await authModel.findUserByEmail(email);

        if (existingUser.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await authModel.createUser(
            name,
            email,
            hashedPassword,
            "employee"
        );

        res.status(201).json({
            success: true,
            message: "Employee registered successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

// Login
exports.login = async (req, res) => {
    try {

        const { email, password, role } = req.body;

        const user = await authModel.findUserByRoleAndEmail(email, role);

        if (user.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or role"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user[0].password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user[0].id,
                email: user[0].email,
                role: user[0].role
            },
            process.env.JWT_SECRET || "cloud_ai_secret_key",
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user[0].id,
                name: user[0].name,
                email: user[0].email,
                role: user[0].role
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};