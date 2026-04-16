const {CourseCreate, getCourseById, publishCourse ,getMyCourses, updateCourse , getPublishedCourses} = require('../controllers/CourseController')
const {instructorAuth}  = require("../middleware/InstructorAuth");
const express = require("express")

const router = express.Router()
const upload = require("../middleware/upload");
console.log("🔥 course.routes.js LOADED");

router.post('/create', instructorAuth, upload.single("thumbnail"), CourseCreate)
// GET my courses for logged-in instructor
router.get("/my", instructorAuth, getMyCourses);
router.get("/published", (req, res, next) => {
  console.log(" /courses/published HIT");
  next();
},instructorAuth, getPublishedCourses);
router.get('/:courseId', instructorAuth, getCourseById)
router.put('/publish/:courseId', instructorAuth, publishCourse)
router.put(
  "/:courseId",
  instructorAuth,
  upload.single("thumbnail"),
  updateCourse
);
// routes/course.routes.js





// router.post('/create', CourseCreate)


module.exports = router