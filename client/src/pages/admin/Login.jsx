import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
        
        // PERSISTENT DATA STORAGE
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.user.role);
        localStorage.setItem('userName', res.data.user.name);

        if (res.data.user.role === 'admin') {
            navigate('/admin-dashboard');
        } else {
            alert("Unauthorized: Only Admins allowed here!");
        }
    } catch (err) {
        alert(err.response?.data?.msg || "Login Failed!");
    }
};

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] p-6">
            <form onSubmit={handleLogin} className="bg-[#161B22] p-12 rounded-[3rem] shadow-2xl w-full max-w-md border border-slate-800">
                <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center text-white font-black italic text-2xl mx-auto mb-6 shadow-xl shadow-red-500/20">A</div>
                <h1 className="text-3xl font-black text-white italic uppercase text-center mb-2 tracking-tighter">Admin <span className="text-red-500">Access</span></h1>
                <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em] text-center mb-10">Authorized Personnel Only</p>
                
                <div className="space-y-5">
                    <input type="email" placeholder="Admin ID" className="w-full bg-[#0B0F19] border border-slate-800 p-4 rounded-2xl text-white outline-none focus:border-red-500 transition-all text-sm" onChange={e => setEmail(e.target.value)} required />
                    <input type="password" placeholder="Password" className="w-full bg-[#0B0F19] border border-slate-800 p-4 rounded-2xl text-white outline-none focus:border-red-500 transition-all text-sm" onChange={e => setPassword(e.target.value)} required />
                    
                    <button className="w-full bg-red-600 py-4.5 rounded-2xl text-white font-black hover:bg-red-700 transition-all uppercase tracking-widest text-xs shadow-xl shadow-red-900/20 active:scale-95 mt-4">
                        Verify Credentials
                    </button>
                    <p onClick={() => navigate('/admin-register')} className="text-center text-slate-500 text-[10px] font-black uppercase tracking-widest cursor-pointer hover:text-white mt-4">Create New Admin Account</p>
                </div>
            </form>
        </div>
    );
};

export default AdminLogin;