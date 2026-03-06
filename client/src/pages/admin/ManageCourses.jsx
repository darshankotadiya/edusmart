import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { FiUploadCloud, FiArrowLeft } from 'react-icons/fi';

const ManageCourses = () => {
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [formData, setFormData] = useState({ title: '', description: '', videoUrl: '', category: '' });

    // AI/ML Category List
    const categories = [
        "Artificial Intelligence Fundamentals", "Machine Learning", "Deep Learning", 
        "Generative AI", "Natural Language Processing", "Computer Vision", 
        "AI Chatbot Development", "Prompt Engineering", "AI Automation", "AI for Data Science"
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        if (file) data.append('thumbnail', file);
        
        try {
            await axios.post('http://localhost:5000/api/courses/add', data);
            alert("✨ Module Uploaded Successfully!");
            navigate('/admin-dashboard');
        } catch (err) { alert("Upload failed!"); }
    };

    return (
        <div className="min-h-screen bg-[#0B0F19] text-white p-10 font-sans">
            <Navbar />
            <div className="max-w-4xl mx-auto mt-10">
                <button onClick={() => navigate('/admin-dashboard')} className="flex items-center gap-2 text-slate-500 font-black text-[10px] uppercase tracking-widest mb-10 hover:text-white">
                    <FiArrowLeft /> Back to Dashboard
                </button>
                <h1 className="text-4xl font-black uppercase italic mb-10">Manage <span className="text-indigo-500">Inventory</span></h1>
                
                <form onSubmit={handleSubmit} className="bg-[#161B22] p-12 rounded-[3rem] border border-slate-800 shadow-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <input className="w-full p-5 bg-[#0B0F19] rounded-2xl outline-none border border-slate-800" placeholder="Module Title" onChange={e => setFormData({...formData, title: e.target.value})} required />
                        
                        {/* Specialized Category Dropdown */}
                        <select className="w-full p-5 bg-[#0B0F19] rounded-2xl border border-slate-800 outline-none text-slate-400" onChange={e => setFormData({...formData, category: e.target.value})} required>
                            <option value="">-- Select AI Category --</option>
                            {categories.map((cat, idx) => (
                                <option key={idx} value={cat}>{cat}</option>
                            ))}
                        </select>

                        <input className="w-full p-5 bg-[#0B0F19] rounded-2xl outline-none border border-slate-800" placeholder="YouTube Video ID" onChange={e => setFormData({...formData, videoUrl: e.target.value})} required />
                        <input type="file" className="w-full p-4 bg-[#0B0F19] rounded-2xl border border-slate-800 text-xs" onChange={e => setFile(e.target.files[0])} required />
                    </div>
                    <textarea rows="4" className="w-full p-6 bg-[#0B0F19] rounded-3xl border border-slate-800 outline-none mb-10" placeholder="Module Description" onChange={e => setFormData({...formData, description: e.target.value})} required></textarea>
                    <button className="w-full bg-indigo-600 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3">
                        <FiUploadCloud size={18}/> Finalize & Upload Module
                    </button>
                </form>
            </div>
        </div>
    );
};
export default ManageCourses;