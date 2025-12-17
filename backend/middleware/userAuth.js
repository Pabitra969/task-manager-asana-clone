const jwt = require("jsonwebtoken");
const { findById } = require("../models/userModel");
require("dotenv").config();

module.exports = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "No token provided",
        code: "NO_TOKEN",
      });
    }

    const token = auth.split(" ")[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET || "changeme");

    const user = await findById(payload.user_id);

    if (!user) {
      return res.status(401).json({
        message: "Invalid token",
        code: "INVALID_TOKEN",
      });
    }
    if (user.account_status === "inactive") {
      return res.status(403).json({
        message: "User account is inactive",
        code: "USER_INACTIVE",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    console.error("auth err", err.message);

    return res.status(401).json({
      message: "Unauthorized user",
      code: "UNAUTHORIZED",
    });
  }
};