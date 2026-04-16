const express = require("express");
const router = express.Router();
const { createSection, deleteSection, updateSection  } = require("../controllers/Section.controller");
const {instructorAuth}  = require("../middleware/InstructorAuth");

router.post("/create", instructorAuth, createSection);
router.delete("/:sectionId", instructorAuth, deleteSection);
router.put("/:sectionId", instructorAuth, updateSection);

module.exports = router;
