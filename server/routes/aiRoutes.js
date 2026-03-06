const express = require('express');
const router = express.Router();
const { chatWithAI } = require('../controllers/aiController');

// AI Chat Route define karo
router.post('/chat', chatWithAI);

module.exports = router;