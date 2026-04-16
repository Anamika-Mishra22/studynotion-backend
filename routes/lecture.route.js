const express = require("express");
const router = express.Router();
const { createLecture , deleteLecture, updateLecture} = require("../controllers/lecture.controller");
const {instructorAuth}  = require("../middleware/InstructorAuth");

router.post("/create", instructorAuth, createLecture);
router.delete("/:lectureId", instructorAuth, deleteLecture);
router.put("/:lectureId", instructorAuth, updateLecture);
module.exports = router;
