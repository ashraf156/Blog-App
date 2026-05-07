const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  createComment,
  getPostComments,
  getComment,
  updateComment,
  deleteComment,
  likeComment,
  unlikeComment,
} = require("../controllers/commentController");

// Public routes
router.get("/post/:postId", getPostComments);
router.get("/:commentId", getComment);

// Private routes
router.post("/post/:postId", protect, createComment);
router.put("/:commentId", protect, updateComment);
router.delete("/:commentId", protect, deleteComment);
router.post("/:commentId/like", protect, likeComment);
router.post("/:commentId/unlike", protect, unlikeComment);

module.exports = router;
