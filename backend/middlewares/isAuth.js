const jwt = require("jsonwebtoken");

const isAuthenticated = (req, res, next) => {
  // Get the token from the authorization header
  const token = req.headers.authorization?.split(" ")[1];

  // Check whether a token exists
  if (!token) {
    return next(new Error("Token expired, login again"));
  }

  try {
    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Save the user ID in the request object
    req.user = decoded.id;

    next();
  } catch (error) {
    return next(new Error("Token expired, login again"));
  }
};

module.exports = isAuthenticated;