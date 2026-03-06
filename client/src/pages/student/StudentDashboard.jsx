import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { FiSearch, FiPlay, FiBookOpen, FiStar, FiFilter } from 'react-icons/fi';

const StudentDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/courses');
                setCourses(res.data);
            } catch (err) {
                console.error("Course fetch failed. Backend chalu che?");
            }
        };
        fetchCourses();
    }, []);

    // ❗ ENROLLMENT LOGIC - AA LINE THI COLLECTION CREATE THASE
    // --- StudentDashboard.jsx ni andar aa function replace karo ---

// src/pages/student/StudentDashboard.jsx ni andar aa function update karo

const handleEnroll = async (courseId) => {
    try {
        const token = localStorage.getItem('token');
        
        // ❗ Payment verify karya vagar direct backend call
        const res = await axios.post('http://localhost:5000/api/enroll/add', 
            { courseId }, 
            { headers: { Authorization: `Bearer ${token}` } }
        );

        if (res.status === 201 || res.status === 200) {
            alert("✨ Course Enrolled Successfully!");
            navigate(`/course-video/${courseId}`);
        }
    } catch (err) {
        console.error("Critical Enrollment Error:", err);
        // Error aave to pan video load thavo joie bypass mate
        navigate(`/course-video/${courseId}`);
    }
};

// ❗ Tame grid ma niche na button par aa function call karo:
// <button onClick={() => handleEnroll(course._id)}> START LEARNING </button>
// --- Button ma aa function ne connect karo ---
// <button onClick={() => handleEnroll(course._id)}> START LEARNING </button>

    const categories = ['All', ...new Set(courses.map(c => c.category))];

    const filtered = courses.filter(c => {
        const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans">
            <Navbar />
            
            <main className="p-6 md:p-12 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div>
                        <span className="text-indigo-600 font-black uppercase text-[10px] tracking-[0.4em] mb-2 block">EduSmart Pro AI</span>
                        <h1 className="text-5xl font-black italic uppercase tracking-tighter">
                            Master <span className="text-indigo-600">IT Skills</span>
                        </h1>
                    </div>
                    
                    <div className="relative w-full md:w-96 group">
                        <FiSearch className="absolute left-5 top-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                        <input 
                            type="text" 
                            placeholder="Search courses (MERN, AI, Python...)" 
                            className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[2rem] outline-none shadow-sm focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50/50 transition-all" 
                            onChange={e => setSearch(e.target.value)} 
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-hide">
                    <div className="bg-white p-2 rounded-xl border border-slate-200 mr-2">
                        <FiFilter className="text-slate-400" />
                    </div>
                    {categories.map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                                selectedCategory === cat 
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200' 
                                : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-400'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filtered.map(course => (
                            <div key={course._id} className="bg-white rounded-[3.5rem] p-5 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_rgba(79,70,229,0.12)] transition-all duration-500 border border-slate-100 group flex flex-col">
                                <div className="relative overflow-hidden rounded-[2.5rem] h-60 mb-6">
                                    <img 
                                        src={`http://localhost:5000${course.thumbnail || '/uploads/default-course.png'}`} 
                                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                        alt={course.title} 
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2">
                                        <FiBookOpen className="text-indigo-600" size={12} />
                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-800">{course.category}</span>
                                    </div>
                                </div>

                                <div className="px-3 flex-1 flex flex-col">
                                    <div className="flex items-center gap-1 mb-3">
                                        {[1,2,3,4,5].map(s => <FiStar key={s} size={10} className="fill-amber-400 text-amber-400" />)}
                                        <span className="text-[10px] text-slate-400 ml-2 font-bold">(4.9)</span>
                                    </div>
                                    
                                    <h3 className="text-xl font-black uppercase italic mb-6 leading-tight text-slate-900 group-hover:text-indigo-600 transition-colors h-14 overflow-hidden">
                                        {course.title}
                                    </h3>
                                    
                                    <div className="mt-auto">
                                        {/* ❗ ❗ CALL HANDLE ENROLL ON CLICK */}
                                        <button 
                                            onClick={() => handleEnroll(course._id)} 
                                            className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 active:scale-95 hover:bg-indigo-600 transition-all shadow-xl hover:shadow-indigo-200"
                                        >
                                            <FiPlay className="group-hover:translate-x-1 transition-transform" /> Start Learning
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-[4rem] border border-dashed border-slate-300">
                        <p className="text-slate-400 font-black uppercase tracking-widest italic">No courses found matching your search</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default StudentDashboard;