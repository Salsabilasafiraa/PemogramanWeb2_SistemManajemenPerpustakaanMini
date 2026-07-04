const express = require("express");
const router = express.Router();

const { login, logout, profile } = require("../controllers/authController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", verifyToken, profile);

module.exports = router;
