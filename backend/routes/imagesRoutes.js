/**
 * @file imagesRoutes.js
 * @description Express router for handling image-related API endpoints.
 *              Defines routes for fetching images from the Pixabay API via the controller.
 * 
 * @route GET /images
 * @returns {Object} JSON response containing images or error message.
 */
const express = require("express");
const { getImages } = require("../controllers/imagesController");

const router = express.Router();

router.get("/", getImages);

module.exports = router;
