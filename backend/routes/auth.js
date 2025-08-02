const express = require("express");
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fetchUser = require("../middleware/fetchUser");

const jwtSecret = process.env.JWT_SECRET;

const router = express.Router();

// ROUTE 1: Creating a new user using POST : "/api/auth/signup".
router.post(
  "/signup",
  [
    body("firstName", "First name is required").notEmpty(),
    body("lastName", "Last name is required").notEmpty(),
    body("email", "Enter valid email").isEmail(),
    body("password", "password must be at least four characters").isLength({
      min: 4,
    }),
  ],
  async (req, res) => {
    const result = validationResult(req);

    if (!result.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.array(),
      });
    }

    const { firstName, lastName, email, password } = req.body;

    try {
      let user = await User.findOne({ email });

      if (user) {
        return res.status(409).json({
          success: false,
          message: "Sorry a user with this email exists already",
        });
      }

      const salt = await bcrypt.genSalt(10);
      const securedPassword = await bcrypt.hash(password, salt);

      user = new User({
        firstName,
        lastName,
        email,
        password: securedPassword,
      });
      await user.save();

      const dataForJwtToken = {
        user: {
          id: user.id,
        },
      };

      const jwtToken = jwt.sign(dataForJwtToken, jwtSecret);

      res.status(201).json({
        success: true,
        message: "Signup success",
        jwtToken,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message,
      });
    }
  }
);

// ROUTE 2: Authenticate a user using : POST "/api/auth/login"
router.post(
  "/login",
  [
    body("email", "Enter valid email").isEmail(),
    body("password", "Password must be at least four characters").isLength({
      min: 4,
    }),
  ],
  async (req, res) => {
    const result = validationResult(req);

    if (!result.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.array(),
      });
    }

    const { email, password } = req.body;

    try {
      // Check for the user in the database with provided email
      let user = await User.findOne({ email });

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Please try to login with correct credentials",
        });
      }

      // Password comparision
      const passwordCompare = await bcrypt.compare(password, user.password);

      if (!passwordCompare) {
        return res.status(401).json({
          success: false,
          message: "Please try to login with correct credentials",
        });
      }

      // JWT Token
      const dataForJwtToken = {
        user: {
          id: user.id,
        },
      };

      const jwtToken = jwt.sign(dataForJwtToken, jwtSecret);

      res.status(200).json({
        success: true,
        message: "Login success",
        jwtToken,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message,
      });
    }
  }
);

// ROUTE 3: Get logged in user details using : GET "/api/auth/getuser"
router.get("/getuser", fetchUser, async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password -Date -__v");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    res
      .status(200)
      .json({ success: true, message: "Get user successfully", user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
});

module.exports = router;
