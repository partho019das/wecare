"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

const BookingPage = () => {
    const searchParams = useSearchParams();
    const [showToast, setShowToast] = useState(false);
    
    // URL থেকে ডাক্তারের নাম এবং আইডি নেওয়া হচ্ছে
    const doctorName = searchParams.get('doctorName') || 'Specialist';
    const doctorId = searchParams.get('doctorId') || '';

    const [formData, setFormData] = useState({
        patientName: '',
        gender: 'Female',
        phone: '',
        date: '2026-05-15',
        time: '16:53',
        reason: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // এখানে আপনি আপনার API বা ডাটাবেজে সাবমিট করার লজিক লিখতে পারেন
        console.log("Booking Data submitted for Doctor ID:", doctorId, formData);
        
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
        }, 4000);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative">
            
            {/* Toast System Notification */}
            {showToast && (
                <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-4 rounded-xl shadow-2xl border border-slate-800 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-xs text-white font-black">✓</div>
                    <div>
                        <p className="text-xs font-bold">Appointment Placed Successfully!</p>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">Your schedule block has been recorded.</p>
                    </div>
                </div>
            )}

            {/* Main Form Window Container */}
            <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-slate-100 p-6 md:p-8">
                
                {/* Heading Titles */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">Book Appointment</h2>
                    <p className="text-sm text-slate-500 mt-0.5">with {doctorName}</p>
                </div>

                {/* Form Elements Context */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {/* User Email Field (Static Preview) */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">User Email</label>
                        <input 
                            type="email" 
                            value="dipty.ph@gmail.com" 
                            disabled 
                            className="w-full bg-slate-50 text-slate-500 text-sm border border-slate-100 px-3.5 py-2.5 rounded-xl cursor-not-allowed"
                        />
                    </div>

                    {/* Doctor Name Field (URL থেকে অটোমেটিক ডাইনামিক ভ্যালু পাচ্ছে) */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Doctor Name</label>
                        <input 
                            type="text" 
                            value={doctorName} 
                            disabled 
                            className="w-full bg-slate-50 text-slate-600 font-medium text-sm border border-slate-100 px-3.5 py-2.5 rounded-xl cursor-not-allowed"
                        />
                    </div>

                    {/* Patient Name Input */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Patient Name *</label>
                        <input 
                            type="text" 
                            name="patientName"
                            required
                            placeholder="Dipty"
                            value={formData.patientName}
                            onChange={handleInputChange}
                            className="w-full bg-indigo-50/40 text-slate-900 text-sm border border-indigo-100/40 focus:border-blue-500 focus:bg-white outline-none px-3.5 py-2.5 rounded-xl transition-all"
                        />
                    </div>

                    {/* Gender and Phone Split Row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Gender *</label>
                            <select 
                                name="gender"
                                value={formData.gender}
                                onChange={handleInputChange}
                                className="w-full bg-indigo-50/40 text-slate-900 text-sm border border-indigo-100/40 focus:border-blue-500 focus:bg-white outline-none px-3.5 py-2.5 rounded-xl transition-all appearance-none"
                            >
                                <option value="Female">Female</option>
                                <option value="Male">Male</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Phone *</label>
                            <input 
                                type="tel" 
                                name="phone"
                                required
                                placeholder="12342354"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full bg-indigo-50/40 text-slate-900 text-sm border border-indigo-100/40 focus:border-blue-500 focus:bg-white outline-none px-3.5 py-2.5 rounded-xl transition-all"
                            />
                        </div>
                    </div>

                    {/* Date and Time Split Row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Date *</label>
                            <input 
                                type="date" 
                                name="date"
                                required
                                value={formData.date}
                                onChange={handleInputChange}
                                className="w-full bg-white text-slate-900 text-sm border border-slate-200 px-3.5 py-2.5 rounded-xl outline-none focus:border-blue-500 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Time *</label>
                            <input 
                                type="time" 
                                name="time"
                                required
                                value={formData.time}
                                onChange={handleInputChange}
                                className="w-full bg-white text-slate-900 text-sm border border-slate-200 px-3.5 py-2.5 rounded-xl outline-none focus:border-blue-500 transition-all"
                            />
                        </div>
                    </div>

                    {/* Reason Input */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Reason (optional)</label>
                        <input 
                            type="text" 
                            name="reason"
                            placeholder="Brief reason for visit"
                            value={formData.reason}
                            onChange={handleInputChange}
                            className="w-full bg-white text-slate-900 text-sm border border-slate-200 focus:border-teal-500 outline-none px-3.5 py-2.5 rounded-xl transition-all"
                        />
                    </div>

                    {/* Action Submission Trigger Button */}
                    <button 
                        type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 rounded-xl shadow-md transition-colors duration-200 mt-2"
                    >
                        Confirm Booking
                    </button>
                </form>
            </div>
        </div>
    );
};

export default BookingPage;