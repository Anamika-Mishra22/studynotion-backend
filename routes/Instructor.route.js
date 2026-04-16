const express = require("express");
const { instructorSignUp, instructorLogin ,getMyProfile, UpdateProfile} = require("../controllers/Instructor.controller");
const router = express.Router();
const {instructorAuth}  = require("../middleware/InstructorAuth");


// Instructor Sign Up
router.post("/signup", instructorSignUp);
// Instructor Login
router.post("/login", instructorLogin);
router.get("/me", instructorAuth, getMyProfile);
router.put("/me", instructorAuth, UpdateProfile);
module.exports = router;