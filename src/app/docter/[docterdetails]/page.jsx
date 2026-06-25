import { getUserById } from '@/app/lib/data';
import React from 'react';
import Link from 'next/link';

const DocterDetailPage = async ({ params }) => {
    const { docterdetails } = await params;
    const detail = await getUserById(docterdetails);

    if (!detail) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white">
                <h2 className="text-2xl font-bold text-red-600 mb-4">Doctor Details Not Found!</h2>
                <Link href="/docter" className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-xl shadow-sm hover:bg-blue-700 transition-all">
                    Back to Directory
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-16 my-12 bg-white min-h-screen">
            
            {/* Back Navigation Action Element */}
            <div className="mb-10">
                <Link 
                    href="/docter" 
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-black text-slate-700 bg-slate-50 border border-slate-200/60 shadow-sm hover:text-blue-600 hover:border-blue-400 hover:shadow-md hover:shadow-blue-600/5 transition-all duration-300"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                    </svg>
                    Back to Specialists
                </Link>
            </div>

            {/* Premium Container with Dynamic Border Light Effect */}
            <div className="bg-gradient-to-b from-slate-50/80 to-white rounded-[32px] border border-slate-200/80 shadow-md shadow-slate-100/50 overflow-hidden relative p-8 md:p-12 hover:border-blue-400/50 transition-all duration-500 group/container">
                
                {/* Border Glow Lighting Overlays */}
                <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent opacity-0 group-hover/container:opacity-100 transition-opacity duration-700"></div>
                <div className="absolute bottom-0 left-1/3 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent opacity-0 group-hover/container:opacity-100 transition-opacity duration-700"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    
                    {/* Media Profile Panel */}
                    <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
                        <div className="relative h-88 w-full max-w-[340px] lg:max-w-full overflow-hidden bg-slate-50 rounded-2xl border border-slate-200/80 shadow-md group/img hover:border-blue-400 transition-colors duration-300">
                            <img
                                src={detail.image}
                                alt={detail.name}
                                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover/img:scale-105" 
                            />
                            <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-black px-3.5 py-2 rounded-full shadow-md uppercase tracking-wider">
                                {detail.specialty}
                            </span>
                        </div>
                        
                        {/* Status Verification Badge */}
                        <div className="mt-6 w-full p-4 bg-white rounded-2xl border border-slate-200/60 flex items-center gap-3.5 shadow-sm hover:border-blue-200 transition-colors duration-300">
                            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shadow-sm shrink-0">
                                ✓
                            </div>
                            <div>
                                <p className="text-xs font-black text-slate-900">Verified Specialist</p>
                                <p className="text-[11px] text-slate-500 font-medium mt-0.5">Ministry of Health Registered</p>
                            </div>
                        </div>
                    </div>

                    {/* Metadata Presentation Area */}
                    <div className="lg:col-span-8 flex flex-col justify-between">
                        <div>
                            {/* Profile Header Block */}
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                                        {detail.name}
                                    </h1>
                                    <p className="text-sm font-black text-blue-600 mt-1.5 uppercase tracking-wide">
                                        {detail.specialty} Specialist
                                    </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-black bg-emerald-50 text-emerald-800 px-4 py-2.5 rounded-xl border border-emerald-200 shadow-sm">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                    {detail.experience} Experience
                                </span>
                            </div>

                            {/* Dynamic Star Rating UI */}
                            <div className="flex items-center gap-1 mb-6">
                                <div className="flex text-amber-400 text-sm">
                                    {[...Array(5)].map((_, index) => (
                                        <svg 
                                            key={index} 
                                            className={`w-4 h-4 ${index < Math.floor(detail.rating || 5) ? 'fill-current' : 'text-slate-200 fill-none stroke-current'}`} 
                                            viewBox="0 0 24 24"
                                            strokeWidth="2"
                                        >
                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-xs font-black text-slate-700 ml-1.5 mt-0.5">
                                    {detail.rating ? detail.rating.toFixed(1) : "5.0"}
                                </span>
                            </div>

                            {/* Narrative Bio */}
                            <div className="mt-6 mb-10">
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2.5">About Doctor</h3>
                                <p className="text-slate-800 text-sm leading-relaxed bg-white p-5 rounded-2xl border border-slate-200/60 shadow-inner shadow-slate-50/50">
                                    {detail.description || "No description available for this specialist."}
                                </p>
                            </div>

                            {/* Information Infrastructure Grid */}
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3.5">Professional Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                                
                                {/* Hospital Deployment */}
                                <div className="p-4.5 rounded-2xl border border-slate-200/60 bg-white flex items-center gap-4 shadow-sm hover:border-slate-300 transition-colors duration-300">
                                    <div className="w-11 h-11 rounded-xl bg-indigo-50/60 border border-indigo-100 flex items-center justify-center text-lg shrink-0">🏢</div>
                                    <div>
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Medical Hospital</p>
                                        <p className="text-sm font-black text-slate-900 mt-0.5">{detail.hospital || 'Not Specified'}</p>
                                    </div>
                                </div>

                                {/* Geographic Chamber Placement */}
                                <div className="p-4.5 rounded-2xl border border-slate-200/60 bg-white flex items-center gap-4 shadow-sm hover:border-slate-300 transition-colors duration-300">
                                    <div className="w-11 h-11 rounded-xl bg-amber-50/60 border border-amber-100 flex items-center justify-center text-lg shrink-0">📍</div>
                                    <div>
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Chamber Location</p>
                                        <p className="text-sm font-black text-slate-900 mt-0.5">{detail.location || 'Not Specified'}</p>
                                    </div>
                                </div>

                                {/* Digital Electronic Mail Endpoint */}
                                <div className="p-4.5 rounded-2xl border border-slate-200/60 bg-white flex items-center gap-4 shadow-sm hover:border-slate-300 transition-colors duration-300">
                                    <div className="w-11 h-11 rounded-xl bg-rose-50/60 border border-rose-100 flex items-center justify-center text-lg shrink-0">✉️</div>
                                    <div>
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Official Email</p>
                                        <p className="text-sm font-bold text-slate-800 break-all mt-0.5">{detail.email || 'Not Available'}</p>
                                    </div>
                                </div>

                                {/* Telephonic Communication Endpoint */}
                                <div className="p-4.5 rounded-2xl border border-slate-200/60 bg-white flex items-center gap-4 shadow-sm hover:border-slate-300 transition-colors duration-300">
                                    <div className="w-11 h-11 rounded-xl bg-teal-50/60 border border-teal-100 flex items-center justify-center text-lg shrink-0">📞</div>
                                    <div>
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Contact Number</p>
                                        <p className="text-sm font-black text-slate-900 mt-0.5">{detail.phone || 'Not Available'}</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Financial Ledger & Transaction Control Banner */}
                        <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-wrap justify-between items-center gap-4 shadow-xl shadow-slate-900/10 border border-slate-800 relative overflow-hidden group/banner">
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/5 via-transparent to-transparent opacity-0 group-hover/banner:opacity-100 transition-opacity duration-500"></div>
                            <div className="relative z-10">
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Total Consultation Fee</p>
                                <div className="flex items-baseline gap-1 mt-1">
                                    <span className="text-3xl font-black text-white tracking-tight">৳ {detail.fee}</span>
                                    <span className="text-[11px] text-slate-400 font-medium">/ per visit</span>
                                </div>
                            </div>

                            {/* Direct Interactive Request Button */}
                            <Link 
                                href={`/appointment/${detail._id || detail.id}`}
                                className="relative z-10 inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-black text-sm rounded-xl px-8 py-4 shadow-md shadow-blue-600/20 transition-all duration-300 transform active:scale-98"
                            >
                                Book Instant Appointment
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default DocterDetailPage;