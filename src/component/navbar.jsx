import Link from 'next/link';
import React from 'react';

const NavbarPage = () => {
    return (
        <nav className='w-full bg-white shadow-sm border-b border-slate-100 sticky top-0 z-50'>
            {/* Wrapper to control padding and alignment */}
            <div className='w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between'>
                
                {/* Logo Section */}
                <div className='flex items-center gap-2 cursor-pointer shrink-0'>
                    <img 
                        className='w-9 h-9 sm:w-10 sm:h-10 object-contain' 
                        src='docter-logo-removebg-preview.png' 
                        alt="WeCare Logo" 
                    />
                    <h1 className='text-xl sm:text-2xl font-extrabold tracking-tight text-slate-800'> 
                        <span className='text-sky-600'>W</span>e<span className='text-sky-600'>C</span>are
                    </h1>
                </div>

                {/* Navigation Links - Hidden on Mobile, Flex on Desktop */}
                <div className='hidden md:flex items-center'>
                    <ul className='flex items-center gap-1 lg:gap-3 font-medium text-slate-600 text-sm lg:text-base'>
                        <li>
                            <Link 
                                href="/" 
                                className='px-3 py-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-all duration-200 block'
                            > 
                                Home 
                            </Link>
                        </li>
                        <li>
                            <Link 
                                href="/Appointment" 
                                className='px-3 py-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-all duration-200 block'
                            > 
                                All Appointment 
                            </Link>
                        </li>
                        <li>
                            <Link 
                                href="/Dashboard" 
                                className='px-3 py-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-all duration-200 block'
                            > 
                                Dashboard 
                            </Link>
                        </li>
                    </ul>
                </div>
                       
                {/* Auth Buttons */}
                <div className='flex items-center gap-2 sm:gap-4'>
                    <button className='px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-sky-600 transition-colors duration-200'>
                        Login
                    </button>
                    <button className='px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm hover:shadow transition-all duration-200 whitespace-nowrap'>
                        Register
                    </button>
                </div>

            </div>
        </nav>
    );
};

export default NavbarPage;