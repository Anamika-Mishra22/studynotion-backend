const Instructor = require("../models/Instructer.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Instructor Sign Up

const instructorSignUp = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      mobile,
      bio,
      avatar,
      qualification,
      experience,
      expertise,
    } = req.body;
    // Check if instructor already exists
    const existingInstructor = await Instructor.findOne({ email });
    if (existingInstructor) {
      return res.status(400).json({ message: "Instructor already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newInstructor = await Instructor.create({
      name,
      email,
      password: hashedPassword,
      mobile,
      bio,
      avatar,
      qualification,
      experience,
        expertise,
    });
    res.status(201).json({
      message: "Instructor registered successfully",
      instructor: newInstructor,
    });
  } catch (error) {
    console.error("Error during instructor sign up:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Instructor Login

const instructorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const instructor = await Instructor.findOne({ email }).select("+password");
    if (!instructor) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const isPasswordValid = await bcrypt.compare(password, instructor.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign({ id: instructor._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(200).json({ message: "Login successful", instructor, token });
  } catch (error) {
    console.error("Error during instructor login:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getMyProfile = async (req, res) => {
  console.log("REQ INSTRUCTOR ID 👉", req.instructor.id);
  try {
    const instructor = await Instructor.findById(req.instructor.id).select(
      "-password",
    );
    console.log("INSTRUCTOR PROFILE 👉", instructor);
    if (!instructor) {
      return res.status(404).json({ message: "Instructor not found" });
    }
    res.status(200).json({ success: true, instructor });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const UpdateProfile = async (req, res) => {
  const { bio,  qualification, experience, expertise } =
    req.body;
  try {
    const instructor = await Instructor.findByIdAndUpdate(
      req.instructor.id,
      { bio, qualification, experience, expertise },
      { new: true },
    ).select("-password");
    res.status(200).json({ success: true, instructor });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Server error" });
  }
};
module.exports = {
  instructorSignUp,
  instructorLogin,
  getMyProfile,
  UpdateProfile,
};
