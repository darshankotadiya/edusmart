import React, { useState } from 'react';
import axios from 'axios';

const AIChat = () => {
    const [prompt, setPrompt] = useState('');
    // ... baki no code function ni andar
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const askAI = async (e) => {
        e.preventDefault();
        if(!prompt) return;
        
        setLoading(true);
        setResponse('');
        
        try {
            // Backend URL verify karjo
            const res = await axios.post('http://localhost:5000/api/ai/chat', { prompt });
            setResponse(res.data.answer);
        } catch (err) {
            setResponse("Backend Server connect nathi thayo. Restart your Server Terminal.");
        } finally {
            setLoading(false);
            setPrompt('');
        }
    };

    return (
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-indigo-50 mt-6 h-full">
            <h3 className="text-xl font-bold text-indigo-700 mb-4 flex items-center gap-2">
                🤖 AI Learning Assistant
            </h3>
            <form onSubmit={askAI} className="space-y-4">
                <textarea 
                    className="w-full p-4 border-2 border-indigo-50 rounded-2xl outline-none focus:border-indigo-500 text-sm"
                    placeholder="Ask your IT doubt..."
                    rows="3"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
                <button 
                    disabled={loading}
                    className={`w-full py-3 rounded-2xl font-bold text-white transition-all ${loading ? 'bg-slate-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                >
                    {loading ? "AI is thinking..." : "Ask Gemini AI ✨"}
                </button>
            </form>
            {response && (
                <div className="mt-6 p-4 bg-indigo-50 rounded-2xl text-slate-700 text-sm border-l-4 border-indigo-500">
                    <strong className="block mb-2 text-indigo-800">AI Tutor:</strong>
                    {response}
                </div>
            )}
        </div>
    );
};

export default AIChat;