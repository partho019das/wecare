import React from 'react';
import Link from 'next/link';
import { getUser } from '../lib/data';

const ApointmentPage = async () => {
    const users = await getUser();

    return (
        <div className="max-w-7xl mx-auto px-4 pt-10 pb-20 bg-white min-h-screen m-10">
            {/* Header Section */}
            <div className="text-center mb-12">
                <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
                    • WORLD-CLASS HEALTHCARE
                </span>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                    Meet Our Trusted Specialists
                </h1>
                <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
                    Meet Our Expert Medical Team
                </p>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {users?.map((doctor) => (
                    <div
                        key={doctor._id || doctor.id}
                        className="group bg-white rounded-2xl border border-slate-200/60 overflow-hidden shadow-[0_4px_25px_-5px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                    >
                        {/* Image Container with Hover Zoom */}
                        <div className="relative h-64 overflow-hidden bg-slate-50">
                            <img
                                src={doctor.image}
                                alt={doctor.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {/* Department Badge */}
                            <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-blue-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                {doctor.specialty}
                            </span>
                        </div>

                        {/* Content Area */}
                        <div className="p-6 flex-1 flex flex-col justify-between">
                            <div>
                                {/* Name and Rating */}
                                <div className="flex justify-between items-start gap-2 mb-2">
                                    <h2 className="text-xl font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                                        {doctor.name}
                                    </h2>
                                    {/* Star Rating */}
                                    <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md text-sm font-bold shrink-0">
                                        <svg className="w-4 h-4 fill-amber-400" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span>{doctor.rating || '4.9'}</span>
                                    </div>
                                </div>

                                {/* Experience & Location */}
                                <p className="text-slate-500 text-sm font-medium mb-3">
                                    Experience: {doctor.experience || '10+ Years'}
                                </p>

                                <p className="text-slate-600 text-sm flex items-start gap-1.5 line-clamp-2">
                                    <span className="shrink-0 mt-0.5">📍</span>
                                    <span>{doctor.hospital}, {doctor.location}</span>
                                </p>
                            </div>

                            {/* Footer / Action Area */}
                            <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100">
                                <div>
                                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                                        Consultation Fee
                                    </p>
                                    <p className="text-xl font-black text-slate-900">
                                        ৳ {doctor.fee}
                                    </p>
                                </div>

                                <Link
                                    href={`/docter/${doctor._id || doctor.id}`}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:shadow-md hover:shadow-blue-600/10 transition-all duration-200"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ApointmentPage;