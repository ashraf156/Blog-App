const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  register,
  login,
  getUserProfile,
  updateUserProfile,
  followUser,
  unfollowUser,
} = require("../controllers/userController");

// Public routes
router.post("/register", register);
router.post("/login", login);
router.get("/profile/:id", getUserProfile);

// Private routes
router.put("/update/:id", protect, updateUserProfile);
router.post("/follow/:userId", protect, followUser);
router.post("/unfollow/:userId", protect, unfollowUser);

module.exports = router;
