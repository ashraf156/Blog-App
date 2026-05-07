const Post = require("../modles/Post");
const User = require("../modles/User");

// @route   POST /api/posts
// @desc    Create a new post
// @access  Private
const createPost = async (req, res) => {
  try {
    const { title, content, image, tags, category } = req.body;
    const userId = req.user.id;

    // Validation
    if (!title || !content) {
      return res.status(400).json({ msg: "Title and content are required" });
    }

    // Create post
    const post = new Post({
      title,
      content,
      image,
      tags: tags ? tags.split(",").map((tag) => tag.trim()) : [],
      category,
      author: userId,
    });

    await post.save();
    await post.populate("author", "username avatar email");

    // Add post to user's posts array
    await User.findByIdAndUpdate(userId, {
      $push: { posts: post._id },
    });

    res.status(201).json({
      msg: "Post created successfully",
      post,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   GET /api/posts
// @desc    Get all posts with pagination
// @access  Public
const getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find({ published: true })
      .populate("author", "username avatar email")
      .populate("comments")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments({ published: true });

    res.status(200).json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   GET /api/posts/:id
// @desc    Get single post by ID
// @access  Public
const getPostById = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true },
    )
      .populate("author", "username avatar email bio followers")
      .populate({
        path: "comments",
        populate: {
          path: "author",
          select: "username avatar email",
        },
      });

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    res.status(200).json({ post });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   PUT /api/posts/:id
// @desc    Update post
// @access  Private
const updatePost = async (req, res) => {
  try {
    const { title, content, image, tags, category, published } = req.body;
    const userId = req.user.id;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    // Check if user is post author
    if (post.author.toString() !== userId) {
      return res
        .status(403)
        .json({ msg: "Not authorized to update this post" });
    }

    // Update fields
    if (title) post.title = title;
    if (content) post.content = content;
    if (image !== undefined) post.image = image;
    if (tags) post.tags = tags.split(",").map((tag) => tag.trim());
    if (category) post.category = category;
    if (published !== undefined) post.published = published;

    await post.save();
    await post.populate("author", "username avatar email");

    res.status(200).json({
      msg: "Post updated successfully",
      post,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   DELETE /api/posts/:id
// @desc    Delete post
// @access  Private
const deletePost = async (req, res) => {
  try {
    const userId = req.user.id;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    // Check if user is post author
    if (post.author.toString() !== userId) {
      return res
        .status(403)
        .json({ msg: "Not authorized to delete this post" });
    }

    await Post.findByIdAndDelete(req.params.id);

    // Remove post from user's posts array
    await User.findByIdAndUpdate(userId, {
      $pull: { posts: req.params.id },
    });

    res.status(200).json({ msg: "Post deleted successfully" });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   POST /api/posts/:id/like
// @desc    Like a post
// @access  Private
const likePost = async (req, res) => {
  try {
    const userId = req.user.id;
    const postId = req.params.id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    // Check if already liked
    if (post.likes.includes(userId)) {
      return res.status(400).json({ msg: "You already liked this post" });
    }

    post.likes.push(userId);
    post.likesCount = post.likes.length;

    await post.save();

    res.status(200).json({
      msg: "Post liked successfully",
      likesCount: post.likesCount,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   POST /api/posts/:id/unlike
// @desc    Unlike a post
// @access  Private
const unlikePost = async (req, res) => {
  try {
    const userId = req.user.id;
    const postId = req.params.id;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    // Check if not liked
    if (!post.likes.includes(userId)) {
      return res.status(400).json({ msg: "You haven't liked this post" });
    }

    post.likes = post.likes.filter((id) => id.toString() !== userId);
    post.likesCount = post.likes.length;

    await post.save();

    res.status(200).json({
      msg: "Post unliked successfully",
      likesCount: post.likesCount,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   GET /api/posts/user/:userId
// @desc    Get all posts by a user
// @access  Public
const getUserPosts = async (req, res) => {
  try {
    const userId = req.params.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find({ author: userId, published: true })
      .populate("author", "username avatar email")
      .populate("comments")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments({
      author: userId,
      published: true,
    });

    res.status(200).json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  getUserPosts,
};
