import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert("✨ Registration Successful!");
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.msg || "Registration Failed!");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <form onSubmit={handleRegister} className="bg-white p-10 rounded-[3rem] shadow-xl w-full max-w-md border border-slate-100">
                <h1 className="text-3xl font-black italic uppercase text-slate-900 mb-8">Join <span className="text-indigo-600">EduSmart</span></h1>
                <div className="space-y-4">
                    <input type="text" placeholder="Full Name" className="w-full p-4 bg-slate-50 rounded-2xl outline-none" onChange={e => setFormData({...formData, name: e.target.value})} required />
                    <input type="email" placeholder="Email Address" className="w-full p-4 bg-slate-50 rounded-2xl outline-none" onChange={e => setFormData({...formData, email: e.target.value})} required />
                    <input type="password" placeholder="Password" className="w-full p-4 bg-slate-50 rounded-2xl outline-none" onChange={e => setFormData({...formData, password: e.target.value})} required />
                    <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest mt-4">Create Account</button>
                    <p onClick={() => navigate('/login')} className="text-center text-[10px] font-black uppercase text-slate-400 cursor-pointer mt-4">Already have account? Login</p>
                </div>
            </form>
        </div>
    );
};
export default Register;