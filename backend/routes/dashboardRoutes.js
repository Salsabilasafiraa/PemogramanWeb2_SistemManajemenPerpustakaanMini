const express = require("express");
const router = express.Router();

const { getDashboardStats, getStatistik } = require("../controllers/dashboardController");

router.get("/stats", getDashboardStats);
router.get("/", getStatistik);

module.exports = router;
