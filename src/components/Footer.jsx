import React from 'react';
import { Link } from 'react-router-dom';

import { FaFacebookF, FaTwitter, FaInstagram, FaApple, FaGooglePlay } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-20 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        
       
        <div className="lg:col-span-1">
          <h2 className="text-4xl font-bold text-[#181E4B] mb-6">Jadoo.</h2>
          <p className="text-[#5E6282] text-sm leading-relaxed">
            Book your trip in minute, get full Control for much longer.
          </p>
        </div>

      
        <div className="lg:ml-10">
          <h4 className="text-[#080809] font-bold text-xl mb-8">Company</h4>
          <ul className="space-y-4 text-[#5E6282] font-medium">
            <li><Link to="/about" className="hover:text-black">About</Link></li>
            <li><Link to="/careers" className="hover:text-black">Careers</Link></li>
            <li><Link to="/mobile" className="hover:text-black">Mobile</Link></li>
          </ul>
        </div>

       
        <div>
          <h4 className="text-[#080809] font-bold text-xl mb-8">Contact</h4>
          <ul className="space-y-4 text-[#5E6282] font-medium">
            <li><Link to="/help" className="hover:text-black">Help/FAQ</Link></li>
            <li><Link to="/press" className="hover:text-black">Press</Link></li>
            <li><Link to="/affiliates" className="hover:text-black">Affiliates</Link></li>
          </ul>
        </div>

      
        <div>
          <h4 className="text-[#080809] font-bold text-xl mb-8">More</h4>
          <ul className="space-y-4 text-[#5E6282] font-medium">
            <li><Link to="/airlinefees" className="hover:text-black">Airlinefees</Link></li>
            <li><Link to="/airline" className="hover:text-black">Airline</Link></li>
            <li><Link to="/low-fare-tips" className="hover:text-black">Low fare tips</Link></li>
          </ul>
        </div>

       
        <div className="flex flex-col items-center lg:items-start">
        
          <div className="flex gap-6 mb-8">
            <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center cursor-pointer hover:shadow-lg transition-all">
              <FaFacebookF className="text-black" />
            </div>
            <div className="w-10 h-10 bg-gradient-to-tr from-[#F85E9F] to-[#AF37D8] shadow-md rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform text-white">
              <FaInstagram size={18} />
            </div>
            <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center cursor-pointer hover:shadow-lg transition-all">
              <FaTwitter className="text-black" />
            </div>
          </div>

          <h4 className="text-[#5E6282] font-medium text-lg mb-4">Discover our app</h4>
          
         
          <div className="flex gap-2">
            <button className="bg-[#080809] text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-gray-800 transition-colors">
              <FaGooglePlay className="text-white" />
              <div className="text-left">
                <p className="text-[8px] uppercase leading-none">Get it on</p>
                <p className="text-xs font-bold">Google Play</p>
              </div>
            </button>
            <button className="bg-[#080809] text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-gray-800 transition-colors">
              <FaApple className="text-white text-lg" />
              <div className="text-left">
                <p className="text-[8px] uppercase leading-none">Available on</p>
                <p className="text-xs font-bold">App Store</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20 text-center text-[#5E6282] text-sm font-medium">
        All rights reserved@jadoo.co
      </div>
    </footer>
  );
};

export default Footer;