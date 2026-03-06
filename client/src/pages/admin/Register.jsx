import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'admin' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert("✨ Admin Registered Successfully!");
            navigate('/admin-login');
        } catch (err) {
            alert(err.response?.data?.msg || "Registration Failed!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] p-6">
            <form onSubmit={handleRegister} className="bg-[#161B22] p-12 rounded-[3rem] shadow-2xl w-full max-w-md border border-slate-800">
                <h1 className="text-3xl font-black text-white italic uppercase text-center mb-10 tracking-tighter">Admin <span className="text-indigo-500">Signup</span></h1>
                <div className="space-y-6">
                    <input type="text" placeholder="Full Name" className="w-full bg-[#0B0F19] border border-slate-800 p-4 rounded-2xl text-white outline-none focus:border-indigo-500" onChange={e => setFormData({...formData, name: e.target.value})} required />
                    <input type="email" placeholder="Email" className="w-full bg-[#0B0F19] border border-slate-800 p-4 rounded-2xl text-white outline-none focus:border-indigo-500" onChange={e => setFormData({...formData, email: e.target.value})} required />
                    <input type="password" placeholder="Password" className="w-full bg-[#0B0F19] border border-slate-800 p-4 rounded-2xl text-white outline-none focus:border-indigo-500" onChange={e => setFormData({...formData, password: e.target.value})} required />
                    <button className="w-full bg-indigo-600 py-4.5 rounded-2xl text-white font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all">Create Admin Account</button>
                    <p onClick={() => navigate('/admin-login')} className="text-center text-[10px] font-black uppercase text-slate-500 cursor-pointer hover:text-white mt-4">Already have an account? Login</p>
                </div>
            </form>
        </div>
    );
};

export default Register;