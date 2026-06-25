import React from 'react';
import { getUser } from '../lib/data';
import Link from 'next/link';

const DocterPage = async () => {
    // Fetch doctor data from the backend
    const users = await getUser();

    // Sort doctors by rating in descending order (highest rating first)
    // Falls back to 0 if rating is missing or undefined
    const sortedDoctors = users?.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    return (
        <div className="max-w-7xl mx-auto px-4 py-20 my-10 bg-white min-h-screen">
            
            {/* Header Section */}
            <div className="text-center max-w-3xl mx-auto px-4 mb-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black bg-blue-50 text-blue-700 mb-6 uppercase tracking-wider border border-blue-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                    World-Class Healthcare
                </span>
                
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
                    Meet Our Trusted Specialists
                </h1>
                <p className="text-slate-700 text-base md:text-lg max-w-xl mx-auto font-medium leading-relaxed">
                    Our top-rated medical experts bring decades of collective experience directly to your care.
                </p>
            </div>

            {/* Dynamic Card Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {
                    sortedDoctors?.map((doctor) => (
                        <div 
                            key={doctor._id || doctor.id} 
                            className="bg-white rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden"
                        >
                            {/* Doctor Image */}
                            <div className="p-4 pb-0">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="rounded-xl h-56 w-full object-cover object-center bg-slate-50 border border-slate-100" 
                                />
                            </div>

                            {/* Card Body */}
                            <div className="p-5 flex flex-col flex-grow">
                                <div className="flex justify-between items-start gap-2 mb-2">
                                    <h2 className="text-xl font-black text-slate-900 tracking-tight">
                                        {doctor.name}
                                    </h2>
                                    <span className="shrink-0 text-xs font-black bg-slate-100 text-slate-800 border border-slate-200 px-2 py-1 rounded-md">
                                        {doctor.experience} Exp
                                    </span>
                                </div>
                                
                                {/* Dynamic Rating UI Container */}
                                <div className="flex items-center gap-1 mb-2">
                                    <div className="flex text-amber-400 text-sm">
                                        {/* Renders 5 filled/empty stars based on rating data */}
                                        {[...Array(5)].map((_, index) => (
                                            <svg 
                                                key={index} 
                                                className={`w-4 h-4 ${index < Math.floor(doctor.rating || 5) ? 'fill-current' : 'text-slate-200 fill-none stroke-current'}`} 
                                                viewBox="0 0 24 24"
                                                strokeWidth="2"
                                            >
                                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                                            </svg>
                                        ))}
                                    </div>
                                    <span className="text-xs font-black text-slate-700 ml-1">
                                        {doctor.rating ? doctor.rating.toFixed(1) : "5.0"}
                                    </span>
                                </div>
                                
                                <p className="text-sm font-black text-blue-600 mb-1.5 uppercase tracking-wide">
                                    {doctor.specialty}
                                </p>
                                <p className="text-xs text-slate-600 font-bold mb-3 flex items-center gap-1">
                                    📍 {doctor.hospital}, {doctor.location}
                                </p>
                                
                                <p className="text-slate-700 text-sm font-medium line-clamp-2 mb-5 flex-grow leading-relaxed">
                                    {doctor.description || "No description available for this specialist."}
                                </p>

                                {/* Fee and Action Button */}
                                <div className="border-t border-slate-100 pt-4 mt-auto flex justify-between items-center gap-2">
                                    <div>
                                        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Consultation Fee</p>
                                        <p className="text-xl font-black text-slate-900">৳ {doctor.fee}</p>
                                    </div>
                                    <Link
                                        href={`/docter/${doctor._id || doctor.id}`}
                                        className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl px-5 py-3 shadow-md shadow-blue-600/10 transition-all"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default DocterPage;