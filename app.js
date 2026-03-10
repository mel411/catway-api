const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const methodOverride = require("method-override");
const catwayRoutes = require("./routes/catwayRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const documentationRoutes = require("./routes/documentationRoutes");

dotenv.config();

const app = express();

// Routes
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const userRoutes = require("./routes/userRoutes");

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride("_method"));
app.use(express.static("public"));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);

// View engine
app.set("view engine", "ejs");

// Use routes
app.use("/", authRoutes);
app.use("/", dashboardRoutes);
app.use("/", userRoutes);
app.use("/", catwayRoutes);
app.use("/", reservationRoutes);
app.use("/", documentationRoutes);

app.use((req, res) => {
  res.status(404).render("404");
});

module.exports = app;
