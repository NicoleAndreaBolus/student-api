const mongoose = require('mongoose');

//Schema
const studentSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  course: String,
  year_level: Number,
  section: String,
  gender: String
});

//Model
const Student = mongoose.model('Student', studentSchema);

module.exports = Student;