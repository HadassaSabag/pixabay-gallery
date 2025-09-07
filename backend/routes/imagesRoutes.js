const express = require("express");
const { getImages } = require("../controllers/imagesController");

const router = express.Router();

router.get("/", getImages);

module.exports = router;
