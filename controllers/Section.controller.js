const Course = require("../models/course.models");
const Section = require("../models/section.model");
const Lecture = require("../models/lecture.model");

// 🔹 Add Section
exports.createSection = async (req, res) => {
  try {
    const { courseId, title } = req.body;

    const section = await Section.create({
      title,
      course: courseId,
    });

    await Course.findByIdAndUpdate(courseId, {
      $push: { sections: section._id },
    });

    res.json({ section });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 🔹 Delete Section

exports.deleteSection = async (req, res) => {
  try {
    const { sectionId } = req.params;

    // 1️⃣ find course which has this sectionId
    const course = await Course.findOne({
      sections: sectionId,
    });

    if (!course) {
      return res.status(404).json({ message: "Course not found for this section" });
    }

    // 2️⃣ remove section reference from course
    course.sections.pull(sectionId);

    // 3️⃣ mark course draft (VERY IMPORTANT)
    course.status = "Draft";

    await course.save();

    // 4️⃣ delete section document itself
    await Section.findByIdAndDelete(sectionId);

    res.status(200).json({
      message: "Section deleted successfully",
      sectionId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete section" });
  }
};


exports.updateSection = async (req, res) => {
  try {
    const { sectionId } = req.params;
    const { title } = req.body;

    // 1️⃣ update section directly
    const section = await Section.findByIdAndUpdate(
      sectionId,
      { title },
      { new: true }
    );

    if (!section) {
      return res.status(404).json({ message: "Section not found" });
    }

    // 2️⃣ find parent course
    const course = await Course.findOne({
      sections: sectionId,
    });

    if (course) {
      course.status = "Draft"; // 🔥 important
      await course.save();
    }

    res.status(200).json({
      message: "Section updated successfully",
      section,
    });
  } catch (error) {
    console.error("UPDATE SECTION ERROR:", error);
    res.status(500).json({ message: "Failed to update section" });
  }
};