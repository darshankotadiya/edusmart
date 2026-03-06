import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { FiTrash2, FiEdit, FiSearch, FiPlus } from 'react-icons/fi';

const AdminDashboard = () => {
    const [courses, setCourses] = useState([]);
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const fetchCourses = async () => {
        const res = await axios.get('http://localhost:5000/api/courses');
        setCourses(res.data);
    };

    useEffect(() => { fetchCourses(); }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Delete this module?")) {
            await axios.delete(`http://localhost:5000/api/courses/${id}`);
            fetchCourses();
        }
    };

    const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            <Navbar />
            <main className="p-8 max-w-7xl mx-auto font-sans">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 border-b pb-8">
                    <h1 className="text-3xl font-black italic uppercase tracking-tighter">Inventory <span className="text-indigo-600">Control</span></h1>
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-80">
                            <FiSearch className="absolute left-4 top-4 text-slate-400" />
                            <input type="text" placeholder="Search inventory..." className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none" onChange={(e) => setSearch(e.target.value)} />
                        </div>
                        <button onClick={() => navigate('/admin/manage-courses')} className="bg-indigo-600 text-white p-4 rounded-2xl shadow-xl"><FiPlus size={20} /></button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {filtered.map(course => (
                        <div key={course._id} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 group p-4">
                            <img src={`http://localhost:5000${course.thumbnail}`} className="h-52 w-full object-cover rounded-[2.2rem]" alt="" />
                            <div className="p-6">
                                <span className="text-[9px] font-black uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">{course.category}</span>
                                <h3 className="text-xl font-black uppercase italic truncate mt-4 mb-8">{course.title}</h3>
                                <div className="flex gap-4">
                                    <button onClick={() => handleDelete(course._id)} className="flex-1 bg-red-50 text-red-600 py-4 rounded-2xl font-black text-[10px] uppercase flex items-center justify-center gap-2 transition-all"><FiTrash2/> Delete</button>
                                    <button onClick={() => navigate(`/admin/edit-course/${course._id}`)} className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black text-[10px] uppercase flex items-center justify-center gap-2 shadow-lg"><FiEdit/> Edit</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};
export default AdminDashboard;