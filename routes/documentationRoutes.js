const express = require("express");
const router = express.Router();

router.get("/documentation", (req, res) => {
  res.render("documentation");
});

module.exports = router;
