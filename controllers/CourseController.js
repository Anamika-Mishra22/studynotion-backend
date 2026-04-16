const Course = require("../models/course.models");
const Section = require("../models/section.model");
const Instructor = require("../models/Instructer.model");

// Course Creation Controller

exports.CourseCreate = async (req, res) => {
  try {
    console.log("req.body", req.body);
    console.log("req.file", req.file);
    console.log("req.instructor", req.instructor);

    if (!req.file) {
      return res.status(400).json({ message: "Thumbnail missing" });
    }
    console.log("REQ INSTRUCTOR ID 👉", req.instructor.id);

    const { title, category, overview, price } = req.body;
    let sections = [];
    if (req.body.sections) {
      sections = JSON.parse(req.body.sections);
    }
    console.log("Parsed sections", sections);

    // cloudnary image URL
    const Course_Thumbnail = req.file?.path;
    if (!Course_Thumbnail) {
      return res.status(400).json({ message: "Course thumbnail is required" });
    }

    const course = await Course.create({
      title,
      category,
      overview,
      thumbnail: Course_Thumbnail,
      instructor: req.instructor.id,
      price,
    });
    if (!course) {
      res.status(500).json({ message: "Course creation failed" });
    }

    await course.save();
    // 2️⃣ add course to instructor's courses array
    await Instructor.findByIdAndUpdate(
      req.instructor.id,
      { $push: { courses: course._id } },
      { new: true },
    );

    if (sections && sections.length > 0) {
      const sectionDocs = await Section.insertMany(
        sections.map((sec) => ({
          title: sec.title,
          course: course._id,
        })),
      );

      // 3️⃣ attach section IDs
      course.sections = sectionDocs.map((sec) => sec._id);
    }

    console.log("course created successfully", course);

    res
      .status(201)
      .json({ success: true, message: "course created successfully", course });
  } catch (err) {
    console.log("Error occurs:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getMyCourses = async (req, res) => {
  try {
    // instructorAuth middleware se req.instructor.id available hoga
    const instructorId = req.instructor.id;

    // find courses jisme instructor match kare
    const courses = await Course.find({ instructor: instructorId })
      .populate("sections") // section info populate kar sakte ho
      .sort({ createdAt: -1 });

    res.status(200).json(courses);
  } catch (err) {
    console.error("Error fetching instructor courses:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// get Instructor Courses on(ViewCourse Page)

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId)
      .populate({
        path: "sections",
        populate: {
          path: "lectures",
        },
      })
      .populate("instructor", "name email");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json({ course });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// publish Course Controller
exports.publishCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.courseId,
      { status: "Published" },
      { new: true },
    );

    res.json({ course });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  console.log("Update course request received");
  try {
    const { courseId } = req.params;
    const { title, category, price } = req.body;
    console.log("BODY 👉", req.body);
    console.log("FILE 👉", req.file);

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });
    if (req.file) {
      course.thumbnail = req.file.path;
    }

    course.title = title;
    course.category = category;
    course.price = price;

    if (req.file) {
      course.thumbnail = req.file.path; // cloudinary url
    }

    course.status = "Draft"; // 🔥 re-publish required
    await course.save();

    res.json({ course });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};


// getPublished Courses for dashboard and student also

exports.getPublishedCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      status: "Published",
    })
      .populate({
        path: "instructor",
        select: "name avatar bio experience expertise",
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      courses,
    });
  } catch (error) {
    console.log("Error fetching published courses:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

