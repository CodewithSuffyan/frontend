import React from 'react';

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
            <li><a href="#" className="hover:text-black">About</a></li>
            <li><a href="#" className="hover:text-black">Careers</a></li>
            <li><a href="#" className="hover:text-black">Mobile</a></li>
          </ul>
        </div>

       
        <div>
          <h4 className="text-[#080809] font-bold text-xl mb-8">Contact</h4>
          <ul className="space-y-4 text-[#5E6282] font-medium">
            <li><a href="#" className="hover:text-black">Help/FAQ</a></li>
            <li><a href="#" className="hover:text-black">Press</a></li>
            <li><a href="#" className="hover:text-black">Affiliates</a></li>
          </ul>
        </div>

       
        <div>
          <h4 className="text-[#080809] font-bold text-xl mb-8">More</h4>
          <ul className="space-y-4 text-[#5E6282] font-medium">
            <li><a href="#" className="hover:text-black">Airlinefees</a></li>
            <li><a href="#" className="hover:text-black">Airline</a></li>
            <li><a href="#" className="hover:text-black">Low fare tips</a></li>
          </ul>
        </div>

       
        <div className="flex flex-col items-center lg:items-start">
         
          <div className="flex gap-6 mb-8">
            <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <span className="text-black text-sm">f</span>
            </div>
            <div className="w-10 h-10 bg-gradient-to-tr from-[#F85E9F] to-[#AF37D8] shadow-md rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform text-white">
              <span className="text-xs">📸</span>
            </div>
            <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <span className="text-black text-sm">🐦</span>
            </div>
          </div>

          <h4 className="text-[#5E6282] font-medium text-lg mb-4">Discover our app</h4>
          
         
          <div className="flex gap-2">
            <button className="bg-black text-white px-4 py-2 rounded-full  items-center hover:opacity-80">
              <span className="text-sm font-bold">Google</span>
            </button>
            <button className="bg-black text-white px-4 py-2 rounded-full flex items-center gap-2 hover:opacity-80">
              <span className="text-sm font-bold"> Store</span>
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