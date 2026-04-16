const Lecture = require("../models/lecture.model");
const Section = require("../models/section.model");
const Course = require("../models/course.models");

// 🔹 Add Lecture
exports.createLecture = async (req, res) => {
  try {
    const { sectionId, title, videoUrl } = req.body;

    const lecture = await Lecture.create({
      title,
      videoUrl,
      section: sectionId,
    });

    await Section.findByIdAndUpdate(sectionId, {
      $push: { lectures: lecture._id },
    });

    res.json({
      sectionId,
      lecture,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



exports.deleteLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;

    // 1️⃣ find section which contains this lecture
    const section = await Section.findOne({
      lectures: lectureId,
    });

    if (!section) {
      return res.status(404).json({ message: "Section not found for this lecture" });
    }

    // 2️⃣ remove lecture reference from section
    section.lectures.pull(lectureId);
    await section.save();

    // 3️⃣ mark parent course as Draft
    const course = await Course.findOne({
      sections: section._id,
    });

    if (course) {
      course.status = "Draft";
      await course.save();
    }

    // 4️⃣ delete lecture document
    await Lecture.findByIdAndDelete(lectureId);

    res.status(200).json({
      message: "Lecture deleted successfully",
      lectureId,
      sectionId: section._id,
    });
  } catch (error) {
    console.error("DELETE LECTURE ERROR:", error);
    res.status(500).json({ message: "Failed to delete lecture" });
  }
};


exports.updateLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const { title, description, videoUrl } = req.body;

    // 1️⃣ update lecture document directly
    const lecture = await Lecture.findByIdAndUpdate(
      lectureId,
      { title, description, videoUrl },
      { new: true }
    );

    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    // 2️⃣ find parent section
    const section = await Section.findOne({
      lectures: lectureId,
    });

    // 3️⃣ mark course as Draft
    if (section) {
      const course = await Course.findOne({
        sections: section._id,
      });

      if (course) {
        course.status = "Draft";
        await course.save();
      }
    }

    res.status(200).json({
      message: "Lecture updated successfully",
      lecture,
    });
  } catch (error) {
    console.error("UPDATE LECTURE ERROR:", error);
    res.status(500).json({ message: "Failed to update lecture" });
  }
};

  
