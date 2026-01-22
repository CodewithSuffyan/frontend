import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
     
      <h1 className="text-9xl font-extrabold text-[#181E4B] tracking-widest">404</h1>
      
      <div className="bg-[#FF946D] px-2 text-sm rounded rotate-12 absolute mb-20 text-white">
        Page Not Found
      </div>

      <div className="mt-10">
        <h2 className="text-3xl font-bold text-[#5E6282] mb-4">
          Oops! You've wandered into the unknown.
        </h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved to another destination.
        </p>

      
        <Link 
          to="/" 
          className="bg-[#F1A501] text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 inline-block"
        >
          Back to Home
        </Link>
      </div>

     
      <div className="mt-12 flex gap-4 opacity-20">
         <span>✈️</span>
         <span>🌍</span>
         <span>✈️</span>
      </div>
    </div>
  );
};

export default NotFound;