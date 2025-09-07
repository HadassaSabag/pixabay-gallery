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
