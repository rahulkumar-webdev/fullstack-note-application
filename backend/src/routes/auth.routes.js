const express = require("express");
const router = express.Router();
const authRoutes = require("../controllers/auth.controller")

router.post("/create",authRoutes.create);
router.post("/register",authRoutes.register);
router.post("/logout",authRoutes.logout);


module.exports = router;