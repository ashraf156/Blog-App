const jwt = require("jsonwebtoken");

// Protect routes - verify token
const protect = (req, res, next) => {
  try {
    let token;

    // Check for token in headers
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // Make sure token exists
    if (!token) {
      return res
        .status(401)
        .json({ msg: "Not authorized to access this route" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };

    return next();
  } catch (error) {
    return res.status(401).json({ msg: "Not authorized to access this route" });
  }
};

module.exports = {
  protect,
};
