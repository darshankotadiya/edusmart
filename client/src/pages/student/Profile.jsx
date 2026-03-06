import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { FiEdit3, FiCamera, FiSave, FiUser, FiMail, FiArrowLeft, FiActivity } from 'react-icons/fi';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({ name: '', email: '', profilePic: '' });
    const [isEditing, setIsEditing] = useState(false);
    const [file, setFile] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/auth/profile', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(res.data);
            } catch (err) { console.error("Identity Fetch Error"); }
        };
        fetchUser();
    }, []);
const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const data = new FormData();
    data.append('name', user.name);
    data.append('email', user.email); // ❗ Email field add kari didhi
    if (file) data.append('profilePic', file);

    try {
        const res = await axios.put('http://localhost:5000/api/auth/profile-update', data, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setUser(res.data);
        setIsEditing(false);
        alert("✨ Identity Synced!");
    } catch (err) { alert("❌ Update Failed! Check Console."); }
};
    return (
        <div className="min-h-screen bg-[#0B0F19] text-white font-sans selection:bg-cyan-500/30">
            <Navbar />
            <main className="max-w-2xl mx-auto p-6 md:p-16">
                
                {/* BACK NAVIGATION */}
                <button onClick={() => navigate(-1)} className="group mb-10 flex items-center gap-3 text-slate-500 hover:text-cyan-400 transition-all duration-300">
                    <div className="bg-slate-900 p-2 rounded-lg group-hover:bg-cyan-500/10"><FiArrowLeft size={18} /></div>
                    <span className="font-black uppercase text-[10px] tracking-[0.3em]">Return to Core</span>
                </button>

                <div className="bg-[#111827] rounded-[4rem] p-12 border border-slate-800/50 shadow-[0_25px_80px_rgba(0,0,0,0.5)] relative overflow-hidden">
                    {/* Background Neon Glow */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full"></div>

                    <div className="relative text-center mb-12">
                        <h1 className="text-3xl font-black italic uppercase tracking-tighter italic flex items-center justify-center gap-3">
                            <FiActivity className="text-cyan-400" /> User <span className="text-cyan-400">Profile</span>
                        </h1>
                    </div>

                    <form onSubmit={handleUpdate} className="space-y-10 relative">
                        {/* Avatar Section */}
                        <div className="flex flex-col items-center">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                                <img 
                                    src={file ? URL.createObjectURL(file) : `http://localhost:5000${user.profilePic || '/uploads/default.png'}`} 
                                    className="relative w-36 h-36 rounded-full object-cover border-4 border-[#111827] shadow-2xl" 
                                    alt="User" 
                                />
                                {isEditing && (
                                    <label className="absolute bottom-1 right-1 bg-cyan-400 text-black p-3 rounded-full cursor-pointer hover:scale-110 active:scale-90 transition-all shadow-xl shadow-cyan-400/20">
                                        <FiCamera size={20} />
                                        <input type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
                                    </label>
                                )}
                            </div>
                        </div>

                        {/* Core Data Fields */}
                        <div className="space-y-6">
                            <div className="group relative">
                                <FiUser className="absolute left-6 top-6 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                                <input 
                                    disabled={!isEditing} 
                                    value={user.name} 
                                    onChange={e => setUser({...user, name: e.target.value})}
                                    className="w-full bg-[#0B0F19] border border-slate-800 p-6 pl-16 rounded-[2rem] outline-none focus:border-cyan-400 transition-all font-bold text-slate-200 placeholder:text-slate-700 disabled:opacity-50" 
                                    placeholder="Enter Your Identity Name" 
                                />
                            </div>
                            <div className="group relative">
    <FiMail className="absolute left-6 top-6 text-slate-500" />
    <input 
        // ❗ Aa 'disabled' attribute check karo
        disabled={!isEditing} 
        value={user.email} 
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        className="w-full bg-[#0B0F19] border border-slate-800 p-6 pl-16 rounded-[2rem] text-slate-200 font-bold outline-none focus:border-cyan-400 transition-all disabled:opacity-50" 
        placeholder="Registered Email" 
    />
</div>
                        </div>

                        {/* Interactive Actions */}
                        <div className="pt-4">
                            {!isEditing ? (
                                <button 
                                    type="button" 
                                    onClick={() => setIsEditing(true)} 
                                    className="w-full bg-slate-800/50 hover:bg-slate-800 py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.4em] flex items-center justify-center gap-4 transition-all duration-300 border border-slate-700/50"
                                >
                                    <FiEdit3 size={18} /> Modify Profile
                                </button>
                            ) : (
                                <button 
                                    type="submit" 
                                    className="w-full bg-cyan-400 text-black py-6 rounded-[2rem] font-black uppercase text-[11px] tracking-[0.4em] flex items-center justify-center gap-4 shadow-[0_15px_40px_rgba(34,211,238,0.25)] hover:shadow-cyan-400/40 active:scale-[0.98] transition-all duration-300"
                                >
                                    <FiSave size={18} /> Synchronize Changes
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};
export default Profile;