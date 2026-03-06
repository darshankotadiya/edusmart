const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const authRoutes = require('./routes/authRoutes');
const courseRoutes = require('./routes/courseRoutes');
const enrollRoutes = require('./routes/enrollRoutes');

const app = express();

// 1. Middleware
app.use(cors());
app.use(express.json());

// 2. Ensure 'uploads' folder exists (Jethi image save karta error na aave)
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// 3. Static Folder for Images (Aa line sachi hovi jaruri che profile pic mate)
app.use('/uploads', express.static(uploadDir));

// 4. Base API Routes
// Khatri karo ke frontend ma URL: http://localhost:5000/api/auth/profile j lakhai che
app.use('/api/auth', authRoutes); 
app.use('/api/courses', courseRoutes);
app.use('/api/enroll', enrollRoutes);

// Base Test Path
app.get('/', (req, res) => res.send("✅ EduSmartPro API is Live!"));

// 5. MongoDB Connection
mongoose.connect('mongodb://localhost:27017/edusmartpro')
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.log("❌ DB Error: ", err));

// 6. Listen
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on: http://localhost:${PORT}`));