const express = require("express");
const {
  getAllPages,
  getPageByIdentifier,
  createPage,
  updatePage,
  deletePage,
} = require("../controllers/pageController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllPages);
router.get("/:identifier", getPageByIdentifier);
router.post("/", authMiddleware, createPage);
router.put("/:id", authMiddleware, updatePage);
router.delete("/:id", authMiddleware, deletePage);

module.exports = router;
