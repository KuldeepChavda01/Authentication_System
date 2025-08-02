const jwt = require("jsonwebtoken");

const jwtSecret = process.env.JWT_SECRET;

const fetchUser = (req, res, next) => {
  const jwtToken = req.header("auth-token");

  if (!jwtToken) {
    return res.status(401).json({ success: false, message: "Token not found" });
  }

  try {
    const data = jwt.verify(jwtToken, jwtSecret);
    req.user = data.user;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Please authenticate using valid token",
    });
  }
};

module.exports = fetchUser;
