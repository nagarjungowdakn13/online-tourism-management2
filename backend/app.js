const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const routes = require("./routes");
const { sequelize } = require("./models");
require("dotenv").config();
const passport = require("passport");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(passport.initialize());

// Routes
app.use("/api", routes);

// Health check
app.get("/", (req, res) => res.send("OTMS Backend API"));

// DB sync
async function syncDb() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("Database synced");
  } catch (err) {
    console.error("Database sync error", err);
    process.exit(1);
  }
}

syncDb();

module.exports = app;
