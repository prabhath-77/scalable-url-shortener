
import express from "express";
import {
    registerUser,
    loginUser
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Temporary protected endpoint for testing authentication
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        message: "Authentication successful",
        userId: req.user.userId
    });
});

export default router;
