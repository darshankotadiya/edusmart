const Enrollment = require('../models/Enrollment');

// server/controllers/enrollmentController.js

exports.enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const studentId = req.user.id; // middleware mathi token check thase

        // Duplicate check
        const existing = await Enrollment.findOne({ student: studentId, course: courseId });
        if (existing) return res.status(200).json({ msg: "Already Enrolled" });

        // Database ma entry create karo
        const newEnroll = new Enrollment({
            student: studentId,
            course: courseId,
            progress: 0
        });

        await newEnroll.save(); // ❗ Aa line MongoDB ma entry padse
        res.status(201).json({ msg: "Enrollment Success!" });
    } catch (err) {
        res.status(500).json({ error: "DB Error: Entry fail" });
    }
};
// --- Student na enroll thaila courses fetch karva mate ---
exports.getMyEnrollments = async (req, res) => {
    try {
        if (!req.user || !req.user.id) {
            return res.status(401).json({ msg: "User not authorized" });
        }

        const data = await Enrollment.find({ student: req.user.id })
            .populate('course') // Course details fetch karva mate
            .sort({ enrolledAt: -1 }); // Latest enrollment upar dekhay

        res.status(200).json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};