const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db=require("./config/db");
const clientRoutes=require("./routes/clientRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT||5000;

// Middleware
app.use(cors());
app.use(express.json());

app.use("/clients",clientRoutes);
app.use("/projects", projectRoutes);
app.use("/tasks", taskRoutes);
app.use("/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 Cloud AI IT Management Backend Running Successfully!");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});