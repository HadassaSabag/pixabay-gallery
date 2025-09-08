/**
 * @file server.js
 * @description Entry point for the Express server application.
 *              Sets up middleware, routes, and starts the server.
 * 
 * @env PORT - The port number on which the server listens (default: 5000).
 * @route /api/images - Handles image-related API requests via imagesRoutes.
 */
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const imagesRoutes = require("./routes/imagesRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/images", imagesRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
