import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // Port 5000 hovu joie
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            
            // Session Persistence
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.user.role);
            localStorage.setItem('userName', res.data.user.name);

            if (res.data.user.role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/student-dashboard');
            }
        } catch (err) {
            alert(err.response?.data?.msg || "Login Failed! Sacha credentials nakho.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F19]">
            <form onSubmit={handleLogin} className="bg-[#161B22] p-12 rounded-[3rem] shadow-2xl w-full max-w-md border border-slate-800">
                <h1 className="text-3xl font-black text-white italic uppercase mb-8 text-center">Login <span className="text-indigo-500">Portal</span></h1>
                <div className="space-y-5">
                    <input type="email" placeholder="Email" className="w-full p-4 bg-[#0B0F19] border border-slate-800 rounded-2xl text-white outline-none" onChange={e => setEmail(e.target.value)} required />
                    <input type="password" placeholder="Password" className="w-full p-4 bg-[#0B0F19] border border-slate-800 rounded-2xl text-white outline-none" onChange={e => setPassword(e.target.value)} required />
                    <button className="w-full bg-indigo-600 py-4 rounded-2xl text-white font-black uppercase tracking-widest shadow-xl active:scale-95">Sign In</button>
                    <p onClick={() => navigate('/register')} className="text-center text-[10px] font-black uppercase text-slate-500 cursor-pointer mt-4">New? Create Account</p>
                </div>
            </form>
        </div>
    );
};
export default Login;