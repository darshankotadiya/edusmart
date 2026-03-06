import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';

const EditCourse = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: '', description: '', videoUrl: '', category: '' });

    const categories = [
        "Artificial Intelligence Fundamentals", "Machine Learning", "Deep Learning", 
        "Generative AI", "Natural Language Processing", "Computer Vision", 
        "AI Chatbot Development", "Prompt Engineering", "AI Automation", "AI for Data Science"
    ];

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/courses/${id}`);
                setFormData(res.data);
            } catch (err) { console.error("Error fetching data"); }
        };
        fetchCourse();
    }, [id]);

const handleUpdate = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', course.title);
    data.append('category', course.category);
    data.append('videoUrl', course.videoUrl);
    data.append('description', course.description);
    if (newFile) data.append('thumbnail', newFile); // Thumbnail upload logic

    try {
        await axios.put(`http://localhost:5000/api/courses/update/${id}`, data);
        alert("✅ Course Updated Successfully!");
        navigate('/admin/manage-courses');
    } catch (err) {
        alert("❌ Update failed!");
    }
};
    return (
        <div className="min-h-screen bg-[#0B0F19] text-white p-10">
            <Navbar />
            <form onSubmit={handleUpdate} className="max-w-4xl mx-auto bg-[#161B22] p-12 rounded-[3rem] border border-slate-800 shadow-2xl space-y-8 mt-10">
                <h1 className="text-4xl font-black uppercase italic mb-10 tracking-tighter">Edit <span className="text-indigo-500">Inventory</span></h1>
                <input className="w-full p-5 bg-[#0B0F19] rounded-2xl outline-none border border-slate-800" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                <select className="w-full p-5 bg-[#0B0F19] rounded-2xl border border-slate-800 outline-none" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required>
                    {categories.map((cat, idx) => <option key={idx} value={cat}>{cat}</option>)}
                </select>
                <input className="w-full p-5 bg-[#0B0F19] rounded-2xl outline-none border border-slate-800" value={formData.videoUrl} onChange={e => setFormData({...formData, videoUrl: e.target.value})} required />
                <textarea rows="4" className="w-full p-6 bg-[#0B0F19] rounded-3xl border border-slate-800 outline-none" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required></textarea>
                <button className="w-full bg-indigo-600 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-xl">Update Module</button>
            </form>
        </div>
    );
};
export default EditCourse;