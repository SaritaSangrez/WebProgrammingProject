const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middlewares/auth");
const { getDashboardStats } = require("../controllers/dashboardController");

router.get("/", protect, admin, getDashboardStats);

module.exports = router;
