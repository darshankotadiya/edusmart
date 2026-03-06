const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const User = require('../models/User');
const { login, getProfile, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// 1. Image Storage Config (Profile Pic mate)
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => {
        cb(null, 'profile-' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// 2. AUTH ROUTES
// Register Route
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ msg: "User already exists" });

        const user = new User({ name, email, password, role: role || 'student' });
        await user.save();
        res.status(201).json({ msg: "Registration Successful" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Login Route
router.post('/login', login); // Aa controller function tame pehla lakhyu hatu te ahiya link thay che


module.exports = router;