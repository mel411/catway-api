const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const protect = require("../middlewares/authMiddleware");

const { 
  createUser,
  updateUser,
  deleteUser
} = require("../services/userService");

router.post("/users/create", protect, async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  await createUser({
    name,
    email,
    password
  });

  res.redirect("/dashboard");
});

router.post("/users/update", protect, async (req, res) => {
  const { id, name, email } = req.body;

  await updateUser(id, { 
    name, 
    email 
  });

  res.redirect("/dashboard");
});

router.post("/users/delete", protect, async (req, res) => {
  const { id } = req.body;

  await deleteUser(id);

  res.redirect("/dashboard");
});

module.exports = router;
