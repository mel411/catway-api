const express = require("express");
const router = express.Router();
const protect = require("../middlewares/authMiddleware");

router.get("/dashboard", protect, (req, res) => {
  res.render("dashboard");
});

module.exports = router;
