import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  
  const activeStyle = "text-orange-500 font-bold lg:underline lg:decoration-2 lg:underline-offset-8";
  const baseStyle = "text-[#181E4B] hover:text-orange-500 transition-colors duration-300 py-2 lg:py-0";

  const navLinks = [
    { name: 'Destinations', path: '/destinationCard' }, 
    { name: 'Hotels', path: '/hotels' },
    { name: 'Flights', path: '/flights' },
    { name: 'Bookings', path: '/bookings' },
    { name: 'Login', path: '/login' },
  ];

  return (
    <nav className="bg-white sticky top-0 z-[100] px-6 md:px-12 py-6 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
     
        <div className="flex items-center cursor-pointer z-[110]">
          <span className="text-3xl font-bold text-[#181E4B]">Jadoo</span>
          <div className="flex ml-[-4px] mt-2">
            <span className="h-2 w-2 bg-[#F1A501] rounded-full"></span>
            <span className="h-2 w-2 bg-[#F1A501] rounded-full ml-1"></span>
          </div>
        </div>

       
        <div className="lg:hidden flex items-center z-[110]">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#181E4B] focus:outline-none p-2"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>

      
        <div className="hidden lg:flex items-center space-x-10 text-gray-700 font-medium">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name}
              to={link.path} 
              className={({ isActive }) => isActive ? activeStyle : baseStyle}
            >
              {link.name}
            </NavLink>
          ))}
          
          <button className="border border-[#181E4B] px-5 py-2 rounded-lg hover:bg-[#181E4B] hover:text-white transition-all duration-300">
            Sign up
          </button>

          <div className="flex items-center cursor-pointer gap-1">
            <span>EN</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
        </div>
      </div>

     
      <div className={`lg:hidden fixed inset-0 bg-white z-[100] transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 text-xl text-gray-700 font-medium">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name}
              to={link.path} 
              onClick={() => setIsOpen(false)} 
              className={({ isActive }) => isActive ? "text-orange-500 font-bold" : "text-[#181E4B]"}
            >
              {link.name}
            </NavLink>
          ))}
          
          <div className="flex flex-col items-center gap-6 w-full px-10">
            <button className="w-full border border-[#181E4B] px-5 py-3 rounded-lg text-[#181E4B]">
              Sign up
            </button>
            <div className="flex items-center gap-1">
              <span>EN</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;