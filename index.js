const express = require("express");
const dataRoutes = require("./Routes/dataRoutes");
const authRoutes = require("./Routes/authRoutes");
const menuRoutes = require("./Routes/menuRoutes");

const app = express();
app.use(express.json());

app.use("/api/v3/menu", menuRoutes);
app.use("/api/v3/users/sri", dataRoutes);
app.use("/api/v3/auth", authRoutes);

module.exports = app;