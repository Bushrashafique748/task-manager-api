const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// DB connect
connectDB(); 

// routes
app.use("/api/tasks", require("./routes/taskRoutes"));

// server start
app.listen(5000, () => console.log("Server running on port 5000"));