const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================
// REGISTER USER
// ===============================
const registerUser = async (req, res) => {
  try {
    console.log("=================================");
    console.log("REGISTER REQUEST");
    console.log("BODY:", req.body);

    const {
      name,
      email,
      password,
      role,
      university,
      department,
      skills,
      interests,
      expertise,
    } = req.body;

    // Validate
    if (!name || !email || !password) {
      console.log("❌ Missing required fields");

      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    // Check existing user
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      console.log("❌ User already exists:", existingUser.email);

      return res.status(400).json({
        message: "User already exists. Please login.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("✅ Password hashed");

    // Create user
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: role || "citizen",

      university: university || "",
      department: department || "",

      skills: Array.isArray(skills) ? skills : [],
      interests: Array.isArray(interests) ? interests : [],
      expertise: Array.isArray(expertise) ? expertise : [],
    });

    console.log("=================================");
    console.log("✅ USER CREATED SUCCESSFULLY");
    console.log("USER ID:", user._id);
    console.log("EMAIL:", user.email);
    console.log("ROLE:", user.role);
    console.log("=================================");

    return res.status(201).json({
      success: true,
      message: "User registered successfully! 🎉",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("=================================");
    console.error("❌ REGISTER ERROR");
    console.error(error);
    console.error("=================================");

    return res.status(500).json({
      success: false,
      message: "Server error during registration",
      error: error.message,
    });
  }
};


// ===============================
// LOGIN USER
// ===============================
const loginUser = async (req, res) => {
  try {
    console.log("=================================");
    console.log("LOGIN REQUEST");
    console.log("BODY:", req.body);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      console.log("❌ USER NOT FOUND:", email);

      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    console.log("✅ USER FOUND:", user.email);

    // Compare password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    console.log("PASSWORD MATCH:", passwordMatch);

    if (!passwordMatch) {
      console.log("❌ PASSWORD DOES NOT MATCH");

      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // JWT
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    console.log("✅ LOGIN SUCCESSFUL");

    return res.status(200).json({
      success: true,
      message: "Login successful! 🎉",
      token,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("=================================");
    console.error("❌ LOGIN ERROR");
    console.error(error);
    console.error("=================================");

    return res.status(500).json({
      success: false,
      message: "Server error during login",
      error: error.message,
    });
  }
};


module.exports = {
  registerUser,
  loginUser,
};