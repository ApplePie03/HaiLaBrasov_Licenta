const express = require("express");
const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
} = require("../controllers/eventController");
const checkAuth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", checkAuth, createEvent);
router.get("/", getEvents);
router.get("/:id", getEventById);
router.post("/:id", checkAuth, updateEvent);

module.exports = router;
