// backend/routes/authRoutes.js
const express = require("express");
const { register, login, getMe, updateMe, refresh } = require('../controllers/authController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh);
router.get("/me", protect, getMe);
router.patch("/me", protect, updateMe);

module.exports = router;
