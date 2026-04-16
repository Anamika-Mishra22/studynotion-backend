const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    default:'',
    },
    email: {
    type: String,
    required: true,
    unique: true,
    },
    password:{
    type: String,
    required: true,
    }
    ,
    confirmPassword:{
    type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
