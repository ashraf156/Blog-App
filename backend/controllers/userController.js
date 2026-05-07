const User = require("../modles/User");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });
};

// @route   POST /api/users/register
// @desc    Register a new user
// @access  Public
const register = async (req, res) => {
  try {
    const { username, email, password, passwordConfirm } = req.body;

    // Validation
    if (!username || !email || !password || !passwordConfirm) {
      return res
        .status(400)
        .json({ msg: "Please provide all required fields" });
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({ msg: "Passwords do not match" });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        msg:
          existingUser.email === email
            ? "Email already in use"
            : "Username already taken",
      });
    }

    // Create new user
    const user = new User({
      username,
      email,
      password,
    });

    await user.save();

    // Generate token
    const token = generateToken(user._id);

    // Return user without password
    const userResponse = await User.findById(user._id).select("-password");

    res.status(201).json({
      msg: "User registered successfully",
      token,
      user: userResponse,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   POST /api/users/login
// @desc    Login user
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ msg: "Please provide email and password" });
    }

    // Check for user
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }

    // Compare password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }

    // Generate token
    const token = generateToken(user._id);

    // Return user without password
    const userResponse = await User.findById(user._id).select("-password");

    res.status(200).json({
      msg: "Login successful",
      token,
      user: userResponse,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   GET /api/users/profile/:id
// @desc    Get user profile
// @access  Public
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password")
      .populate("posts")
      .populate("followers")
      .populate("following");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.status(200).json({ user });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   PUT /api/users/update/:id
// @desc    Update user profile
// @access  Private
const updateUserProfile = async (req, res) => {
  try {
    const { username, bio, avatar } = req.body;

    // Check if user exists
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Check if new username is already taken (if changed)
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.status(400).json({ msg: "Username already taken" });
      }
      user.username = username;
    }

    if (bio !== undefined) user.bio = bio;
    if (avatar !== undefined) user.avatar = avatar;

    await user.save();

    const updatedUser = await User.findById(req.params.id).select("-password");

    res.status(200).json({
      msg: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   POST /api/users/follow/:userId
// @desc    Follow a user
// @access  Private
const followUser = async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const userToFollowId = req.params.userId;

    if (currentUserId === userToFollowId) {
      return res.status(400).json({ msg: "You cannot follow yourself" });
    }

    const currentUser = await User.findById(currentUserId);
    const userToFollow = await User.findById(userToFollowId);

    if (!userToFollow) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Check if already following
    if (currentUser.following.includes(userToFollowId)) {
      return res
        .status(400)
        .json({ msg: "You are already following this user" });
    }

    currentUser.following.push(userToFollowId);
    userToFollow.followers.push(currentUserId);

    await currentUser.save();
    await userToFollow.save();

    res.status(200).json({ msg: "User followed successfully" });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

// @route   POST /api/users/unfollow/:userId
// @desc    Unfollow a user
// @access  Private
const unfollowUser = async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const userToUnfollowId = req.params.userId;

    const currentUser = await User.findById(currentUserId);
    const userToUnfollow = await User.findById(userToUnfollowId);

    if (!userToUnfollow) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Check if following
    if (!currentUser.following.includes(userToUnfollowId)) {
      return res.status(400).json({ msg: "You are not following this user" });
    }

    currentUser.following = currentUser.following.filter(
      (id) => id.toString() !== userToUnfollowId,
    );
    userToUnfollow.followers = userToUnfollow.followers.filter(
      (id) => id.toString() !== currentUserId,
    );

    await currentUser.save();
    await userToUnfollow.save();

    res.status(200).json({ msg: "User unfollowed successfully" });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

module.exports = {
  register,
  login,
  getUserProfile,
  updateUserProfile,
  followUser,
  unfollowUser,
};
