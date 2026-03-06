const mongoose = require('mongoose');
const courseSchema = new mongoose.Schema({
    title: String,
    description: String,
    videoUrl: String,
    category: String,
    thumbnail: String
});
module.exports = mongoose.model('Course', courseSchema);