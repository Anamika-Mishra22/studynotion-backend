const jwt = require("jsonwebtoken");
const Instructor = require("../models/Instructer.model");

const instructorAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 🔥 REAL INSTRUCTOR FETCH
    const instructor = await Instructor.findById(decoded.id).select("-password");

    if (!instructor) {
      return res.status(401).json({ message: "Instructor not found" });
    }

    req.instructor = instructor;

    console.log("INSTRUCTOR AUTH USER 👉", req.instructor); // ✅ AB SAHI JAGAH

    next();
  } catch (error) {
    console.log("InstructorAuth Error:", error.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { instructorAuth };




