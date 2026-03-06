const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.chatWithAI = async (req, res) => {
    try {
        const { prompt } = req.body;
        // Step 1: Manual key verify
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) return res.status(500).json({ answer: "Key missing in .env!" });

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const result = await model.generateContent(prompt);
        res.json({ answer: result.response.text() });
    } catch (err) {
        console.error("Gemini Error:", err.message);
        res.status(500).json({ answer: "AI logic error: Check API key format." });
    }
};