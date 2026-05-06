const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // get token from header
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    // remove "Bearer "
    const cleanToken = token.split(" ")[1];

    // verify token
    const decoded = jwt.verify(cleanToken, process.env.JWT_SECRET);

    // attach user info to request
    req.user = decoded;

    next();

  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;