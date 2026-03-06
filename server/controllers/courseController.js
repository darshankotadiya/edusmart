const Course = require('../models/Course');


// 1. Single Module Fetch (Start Now & Edit mate)
exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ msg: "Module not found" });
        res.status(200).json(course);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 2. Update Module (Admin Edit Logic)

exports.updateCourse = async (req, res) => {
    try {
        const { title, description, videoUrl, category } = req.body;
        const updateData = { title, description, videoUrl, category };

        // Jo navi file upload kari hoy to thumbnail update karo
        if (req.file) {
            updateData.thumbnail = `/uploads/${req.file.filename}`;
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            req.params.id, 
            updateData, 
            { new: true }
        );

        if (!updatedCourse) return res.status(404).json({ msg: "Module not found" });
        res.status(200).json(updatedCourse);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. List, Add, Delete (Standard CRUD)
exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.status(200).json(courses);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.addCourse = async (req, res) => {
    try {
        const { title, description, videoUrl, category } = req.body;
        const thumbnail = req.file ? `/uploads/${req.file.filename}` : "";
        const newCourse = new Course({ title, description, videoUrl, category, thumbnail });
        await newCourse.save();
        res.status(201).json(newCourse);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteCourse = async (req, res) => {
    try {
        await Course.findByIdAndDelete(req.params.id);
        res.json({ msg: "Deleted" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};