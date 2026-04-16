const mongoose = require("mongoose");

const InstructorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    mobile:{
      type: Number,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false, // 🔐 security
    },

    

   avatar: {
      type: String,
   },
    bio:{
      type: String,
    } ,
    

    expertise: {
      type: [String],
      default: [],
    },

    experience: {
      type: Number, // years
      default: 0,
    },

    qualification: {
      type: String,
      trim: true,
    },

   
   courses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
      }
    ],
    

     isApproved: { type: Boolean, default: false }


    
  },
  { timestamps: true } // createdAt + updatedAt
);

module.exports = mongoose.model("Instructor", InstructorSchema);
