const User = require('../models/User');
const jwt = require('jsonwebtoken');

// --- 1. LOGIN ---
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(400).json({ msg: "Invalid Credentials" });
        }
        // "SECRET_KEY" tamara middleware sathe match thavo joie
        const token = jwt.sign({ id: user._id }, "SECRET_KEY", { expiresIn: '1d' });
        res.json({ token, user: { name: user.name, role: user.role, email: user.email } });
    } catch (err) { res.status(500).json({ msg: "Server Error" }); }
};

// --- 2. GET PROFILE ---
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.status(200).json(user);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// --- 3. UPDATE PROFILE ---
exports.updateProfile = async (req, res) => {
    try {
        const { name, email } = req.body;
        let updateData = { name, email };
        if (req.file) {
            updateData.profilePic = `/uploads/${req.file.filename}`;
        }
        const updatedUser = await User.findByIdAndUpdate(req.user.id, updateData, { new: true }).select('-password');
        res.status(200).json(updatedUser);
    } catch (err) { res.status(500).json({ error: err.message }); }
};