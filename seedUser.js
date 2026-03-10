const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    const existingUser = await User.findOne({ email: "admin@test.com" });

    if (existingUser) {
      console.log("User already exists.");
      process.exit();
    }

    await User.create({
      name: "Admin",
      email: "admin@test.com",
      password: hashedPassword
    });

    console.log("Test user created successfully.");
    process.exit();
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
  