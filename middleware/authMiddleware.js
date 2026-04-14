/**
 * authMiddleware.js
 * ------------------
 * JWT Authentication Middleware
 */

const jwt = require("jsonwebtoken");

// Middleware function
const authMiddleware = (req, res, next) => {
  try {
    // 1️⃣ Get Authorization header safely
    const authHeader = req.headers?.authorization;

    // 2️⃣ Check if header exists
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Authorization header missing",
      });
    }

    // 3️⃣ Split into Bearer + token
    const parts = authHeader.split(" ");

    if (parts.length !== 2) {
      return res.status(401).json({
        success: false,
        message: "Invalid Authorization format",
      });
    }

    const [scheme, token] = parts;

    // 4️⃣ Validate format
    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({
        success: false,
        message: "Malformed token",
      });
    }

    // 5️⃣ Check if JWT_SECRET exists
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing in .env");
      return res.status(500).json({
        success: false,
        message: "Server configuration error",
      });
    }

    // 6️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 7️⃣ Attach user data
    req.user = decoded;

    // 8️⃣ Continue request
    next();

  } catch (error) {
    console.error("AUTH ERROR:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;