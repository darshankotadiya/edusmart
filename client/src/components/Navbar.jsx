import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';

const Navbar = () => {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login', { replace: true });
    };

    return (
        <nav className="bg-white border-b border-slate-100 px-10 py-4 flex justify-between items-center sticky top-0 z-50">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate(role === 'admin' ? '/admin-dashboard' : '/student-dashboard')}>
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black italic">E</div>
                <h1 className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">EduSmart<span className="text-indigo-600">Pro</span></h1>
            </div>
            
            <div className="flex items-center gap-6">
                
                <span className="text-[10px] bg-slate-100 px-3 py-1.5 rounded-full font-black uppercase text-slate-500 tracking-widest">{role}</span>
                <button onClick={handleLogout} className="bg-slate-900 text-white px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all">Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;