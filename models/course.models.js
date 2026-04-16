const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: String,
    overview: String,
    thumbnail: String,
    price: Number,

    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Instructor",
    },

    sections: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section",
      },
    ],

    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Course", courseSchema);
