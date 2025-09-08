/**
 * Controller for fetching images from Pixabay API.
 * 
 * @function getImages
 * @description Handles GET requests to retrieve images based on category, page, and sort order.
 *              Validates query parameters and returns a JSON response with the images.
 * 
 * @param {Object} req - Express request object. Expects query parameters:
 *   - category {string} (optional): The category of images to fetch (default: "nature").
 *   - page {number} (optional): The page number for pagination (default: 1).
 *   - sort {string} (optional): Sort order, either "id" or "date" (default: "id").
 * @param {Object} res - Express response object.
 * 
 * @returns {Object} JSON response containing images or error message.
 */
const { fetchImagesFromPixabay } = require("../utils/pixabayService");

const getImages = async (req, res) => {
  try {
    const category = (req.query.category || "nature").trim();
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const sort = (req.query.sort || "id").toLowerCase();

    if (!["id", "date"].includes(sort)) {
      return res.status(400).json({ error: 'Invalid sort. Use "id" or "date".' });
    }

    const result = await fetchImagesFromPixabay(category, page, sort);
    return res.json(result);
  } catch (error) {
    console.error(" Error fetching images:", error.message);
    res
      .status(error.status || 500)
      .json({ error: error.message || "Failed to fetch images" });
  }
};

module.exports = { getImages };
