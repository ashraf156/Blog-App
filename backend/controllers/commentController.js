const Comment = require("../modles/Comment");
const Post = require("../modles/Post");

// @route   POST /api/comments/post/:postId
// @desc    Create a new comment on a post
// @access  Private
const createComment = async (req, res) => {
  try {
    const { content, parentComment } = req.body;
    const userId = req.user.id;
    const postId = req.params.postId;

    // Validation
    if (!content) {
      return res.status(400).json({ msg: "Comment content is required" });
    }

    // Check if post exists
    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    // Create comment
    const comment = new Comment({
      content,
      author: userId,
      post: postId,
      parentComment: parentComment || null,
    });

    await comment.save();
    await comment.populate("author", "username avatar email");

    // Add comment to post
    post.comments.push(comment._id);
    post.commentsCount = post.comments.length;
    await post.save();

    // If it's a reply, add it to parent comment
    if (parentComment) {
      await Comment.findByIdAndUpdate(parentComment, {
        $push: { replies: comment._id },
      });
    }

    res.status(201).json({
      msg: "Comment created successfully",
      comment,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   GET /api/comments/post/:postId
// @desc    Get all comments for a post
// @access  Public
const getPostComments = async (req, res) => {
  try {
    const postId = req.params.postId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const comments = await Comment.find({ post: postId, parentComment: null })
      .populate("author", "username avatar email")
      .populate({
        path: "replies",
        populate: {
          path: "author",
          select: "username avatar email",
        },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Comment.countDocuments({
      post: postId,
      parentComment: null,
    });

    res.status(200).json({
      comments,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   GET /api/comments/:commentId
// @desc    Get single comment
// @access  Public
const getComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId)
      .populate("author", "username avatar email")
      .populate({
        path: "replies",
        populate: {
          path: "author",
          select: "username avatar email",
        },
      });

    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    res.status(200).json({ comment });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   PUT /api/comments/:commentId
// @desc    Update comment
// @access  Private
const updateComment = async (req, res) => {
  try {
    const { content } = req.body;
    const userId = req.user.id;

    // Validation
    if (!content) {
      return res.status(400).json({ msg: "Comment content is required" });
    }

    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    // Check if user is comment author
    if (comment.author.toString() !== userId) {
      return res
        .status(403)
        .json({ msg: "Not authorized to update this comment" });
    }

    comment.content = content;
    await comment.save();
    await comment.populate("author", "username avatar email");

    res.status(200).json({
      msg: "Comment updated successfully",
      comment,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   DELETE /api/comments/:commentId
// @desc    Delete comment
// @access  Private
const deleteComment = async (req, res) => {
  try {
    const userId = req.user.id;

    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    // Check if user is comment author
    if (comment.author.toString() !== userId) {
      return res
        .status(403)
        .json({ msg: "Not authorized to delete this comment" });
    }

    // Remove comment from post
    await Post.findByIdAndUpdate(comment.post, {
      $pull: { comments: req.params.commentId },
      $inc: { commentsCount: -1 },
    });

    // Remove comment from parent if it's a reply
    if (comment.parentComment) {
      await Comment.findByIdAndUpdate(comment.parentComment, {
        $pull: { replies: req.params.commentId },
      });
    } else {
      // If it's a main comment, remove its replies
      if (comment.replies.length > 0) {
        await Comment.deleteMany({ _id: { $in: comment.replies } });
      }
    }

    await Comment.findByIdAndDelete(req.params.commentId);

    res.status(200).json({ msg: "Comment deleted successfully" });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   POST /api/comments/:commentId/like
// @desc    Like a comment
// @access  Private
const likeComment = async (req, res) => {
  try {
    const userId = req.user.id;
    const commentId = req.params.commentId;

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    // Check if already liked
    if (comment.likes.includes(userId)) {
      return res.status(400).json({ msg: "You already liked this comment" });
    }

    comment.likes.push(userId);
    comment.likesCount = comment.likes.length;

    await comment.save();

    res.status(200).json({
      msg: "Comment liked successfully",
      likesCount: comment.likesCount,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   POST /api/comments/:commentId/unlike
// @desc    Unlike a comment
// @access  Private
const unlikeComment = async (req, res) => {
  try {
    const userId = req.user.id;
    const commentId = req.params.commentId;

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({ msg: "Comment not found" });
    }

    // Check if not liked
    if (!comment.likes.includes(userId)) {
      return res.status(400).json({ msg: "You haven't liked this comment" });
    }

    comment.likes = comment.likes.filter((id) => id.toString() !== userId);
    comment.likesCount = comment.likes.length;

    await comment.save();

    res.status(200).json({
      msg: "Comment unliked successfully",
      likesCount: comment.likesCount,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  createComment,
  getPostComments,
  getComment,
  updateComment,
  deleteComment,
  likeComment,
  unlikeComment,
};
