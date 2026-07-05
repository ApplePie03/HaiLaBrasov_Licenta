const express = require("express");
const checkAuth = require("../middleware/authMiddleware");
const {
  addReview,
  editReview,
  deleteReview,
} = require("../controllers/reviewController");

const router = express.Router();

router.post("/", checkAuth, addReview);
router.patch("/:id", checkAuth, editReview);
router.delete("/:id", checkAuth, deleteReview);

module.exports = router;
