import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
 
  const activeStyle = "text-orange-500 font-bold underline decoration-2 underline-offset-8";
  const baseStyle = "hover:text-orange-500 transition-colors duration-300";

  return (
    <nav className="flex items-center justify-between px-12 py-6 bg-white sticky top-0 z-50">
     
      <div className="flex items-center cursor-pointer">
        <span className="text-3xl font-bold text-[#181E4B]">Jadoo</span>
       
        <div className="flex ml-[-4px] mt-2">
          <span className="h-2 w-2 bg-[#F1A501] rounded-full"></span>
          <span className="h-2 w-2 bg-[#F1A501] rounded-full ml-1"></span>
        </div>
      </div>

     
      <div className="flex items-center space-x-10 text-gray-700 font-medium">
        <NavLink 
          to="/destinations" 
          className={({ isActive }) => isActive ? activeStyle : baseStyle}
        >
          Destinations
        </NavLink>
        
        <NavLink 
          to="/hotels" 
          className={({ isActive }) => isActive ? activeStyle : baseStyle}
        >
          Hotels
        </NavLink>

        <NavLink 
          to="/flights" 
          className={({ isActive }) => isActive ? activeStyle : baseStyle}
        >
          Flights
        </NavLink>

        <NavLink 
          to="/bookings" 
          className={({ isActive }) => isActive ? activeStyle : baseStyle}
        >
          Bookings
        </NavLink>

        <NavLink 
          to="/login" 
          className={({ isActive }) => isActive ? activeStyle : baseStyle}
        >
          Login
        </NavLink>
        
      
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
    </nav>
  );
};

export default Navbar;