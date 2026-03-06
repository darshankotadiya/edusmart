import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import { FiLock, FiDownload, FiCheckCircle, FiPlay } from 'react-icons/fi';

const CourseVideo = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [isPaid, setIsPaid] = useState(false);
    const [showBill, setShowBill] = useState(false);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/courses/${id}`);
                setCourse(res.data);
            } catch (err) { console.error("Fetch Error"); }
        };
        fetchCourse();
    }, [id]);

    // FIXED: YouTube ID Extraction to fix playback error
    const getYouTubeID = (url) => {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : url;
    };

    // RAZORPAY LIVE SCANNER LOGIC
    const handlePayment = () => {
        const options = {
            key: "rzp_test_TAMARI_REAL_KEY_NAKHO", // ❗ 401 error fix karva dashboard mathi key nakho
            amount: 499 * 100, 
            currency: "INR",
            name: "EduSmartPro AI",
            description: `Buying ${course?.title}`,
            handler: function (response) {
                setIsPaid(true);
                setShowBill(true);
                alert("✨ Payment Verified!");
            },
            config: { display: { blocks: { banks: { name: 'Scanner / UPI', instruments: [{ method: 'upi' }] } }, sequence: ['block.banks'] } },
            theme: { color: "#4F46E5" }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    if (!course) return <div className="text-center mt-20 font-black">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            <Navbar />
            <main className="p-8 max-w-7xl mx-auto">
                {/* 1. Details Section */}
                {!isPaid && (
                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 mb-10">
                        <div className="flex flex-col md:flex-row gap-10">
                            <img src={`http://localhost:5000${course.thumbnail}`} className="w-full md:w-1/3 rounded-[2rem] shadow-lg" alt="" />
                            <div className="flex-1">
                                <h1 className="text-4xl font-black italic uppercase text-slate-900">{course.title}</h1>
                                <p className="text-slate-500 mt-4 mb-8">{course.description}</p>
                                <button onClick={handlePayment} className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black uppercase flex items-center gap-3 shadow-xl">
                                    <FiLock /> Pay ₹499 via Scanner
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* 2. Video Player */}
                <div className="aspect-video bg-black rounded-[3rem] overflow-hidden shadow-2xl">
                    {isPaid ? (
                        <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${getYouTubeID(course.videoUrl)}?autoplay=1`} title="Player" frameBorder="0" allowFullScreen></iframe>
                    ) : (
                        <div className="h-full flex items-center justify-center bg-slate-900 text-white font-black italic">CONTENT LOCKED - COMPLETE PAYMENT</div>
                    )}
                </div>

                {/* 3. Live Receipt Section */}
                {showBill && (
                    <div className="mt-10 p-10 bg-white border-4 border-indigo-50 rounded-[2.5rem] max-w-2xl mx-auto shadow-2xl print:border-none print:shadow-none">
                        <div className="flex justify-between items-center mb-8 border-b pb-6">
                            <h2 className="text-2xl font-black italic uppercase">EduSmartPro <span className="text-indigo-600">Bill</span></h2>
                            <FiCheckCircle size={30} className="text-emerald-500" />
                        </div>
                        <div className="space-y-4 font-bold text-sm">
                            <div className="flex justify-between"><span>Course Name:</span> <span className="uppercase italic">{course.title}</span></div>
                            <div className="flex justify-between"><span>Student:</span> <span className="uppercase italic">Darshan Kotadiya</span></div>
                            <div className="flex justify-between text-indigo-600 text-lg"><span>Total Amount:</span> <span>₹499.00</span></div>
                        </div>
                        <button onClick={() => window.print()} className="mt-10 w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 print:hidden transition-all active:scale-95">
                            <FiDownload /> Print Receipt
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};
export default CourseVideo;