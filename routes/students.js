function normalizeGender(val) {
    if (!val) return '';
    const trimmed = val.trim();
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

const express = require('express');
const router = express.Router();

const Student = require('../models/Student');

// Create API 
router.post('/', async (req, res) => {
    const{ firstname, lastname, course, year_level, section, gender } = req.body;
    const student = new Student({ firstname, lastname, course, year_level, section, gender });
    await student.save();
    res.status(201).json(student);
});

// GET STUDENTS 
router.get('/', async (req, res) => {
    const filter = {};
    if (req.query.course) {
        filter.course = req.query.course;
    }
    if (req.query.year_level) {
        filter.year_level = req.query.year_level;
    }
    if (req.query.gender) {
        filter.gender = req.query.gender;
    }
    const students = await Student.find(filter);
    res.json(students);
});

// DELETE
router.delete('/:id', async (req, res, next) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        next(error);
    }
});

// UPDATE
router.put('/:id', async (req, res, next) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedStudent) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({
            message: "Student updated successfully",
            student: updatedStudent
        });
    } catch (error) {
        next(error);
    }
});


module.exports = router;