const express = require('express');
const router = express.Router();
const { enrollCourse, getMyEnrollments } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/add', protect, enrollCourse);
router.get('/my-list', protect, getMyEnrollments);

module.exports = router;