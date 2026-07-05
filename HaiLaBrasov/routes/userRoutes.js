const {
  registerUser,
  loginUser,
  getProfile,
} = require("../controllers/userController");
const checkAuth = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

router.post("/login", loginUser);
router.post("/register", registerUser);
router.get("/profile", checkAuth, getProfile);

module.exports = router;
