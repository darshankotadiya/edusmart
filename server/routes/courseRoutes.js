const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getCourses, getCourseById, addCourse, updateCourse, deleteCourse } = require('../controllers/courseController');

// Image Upload Configuration
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        cb(null, 'course-' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// ROUTES
router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/add', upload.single('thumbnail'), addCourse); // ❗ thumbnail field mandatory
router.put('/update/:id', upload.single('thumbnail'), updateCourse);
router.delete('/:id', deleteCourse);

module.exports = router;