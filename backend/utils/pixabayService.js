/**
 * @file pixabayService.js
 * @description Utility for interacting with the Pixabay API.
 *              Provides a function to fetch images by category, page, and sort order.
 * 
 * @function fetchImagesFromPixabay
 * @param {string} category - The category of images to fetch (default: "nature").
 * @param {number} page - The page number for pagination (default: 1).
 * @param {string} sort - Sort order, either "id" or "date" (default: "id").
 * @returns {Promise<Object>} Object containing total hits, page, perPage, and images array.
 * @throws {Error} If the request to Pixabay fails.
 */
const axios = require("axios");

const PIXABAY_API_KEY = process.env.PIXABAY_API_KEY;


async function fetchImagesFromPixabay(category, page = 1, sort = "id") {
  const perPage = 9;

  const params = new URLSearchParams({
    key: PIXABAY_API_KEY,
    q: category || "nature",
    page: String(page),
    per_page: String(perPage),
    safesearch: "true",
  });

  if (sort === "date") {
    params.set("order", "latest");
  }

  const url = `https://pixabay.com/api/?${params.toString()}`;

  try {
    const response = await axios.get(url);
    let images = response.data?.hits || [];

    if (sort === "id") {
      images = images.sort((a, b) => a.id - b.id);
    }

    return {
      total: response.data?.totalHits ?? 0,
      page,
      perPage,
      images,
    };
  } catch (err) {
    const status = err.response?.status || 500;
    const msg =
      err.response?.data?.message ||
      err.message ||
      "Failed to fetch from Pixabay";
    const error = new Error(msg);
    error.status = status;
    throw error;
  }
}

module.exports = { fetchImagesFromPixabay };
