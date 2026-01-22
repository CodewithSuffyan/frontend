import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen px-6 lg:px-20 py-12 flex flex-col lg:flex-row items-center justify-between">
      
     
      <div className="flex-1 z-10 text-center lg:text-left">
        <h3 className="text-orange-500 font-bold uppercase tracking-[0.2em] text-sm md:text-base mb-4">
          Best Destinations around the world
        </h3>
        
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#181E4B] leading-tight mb-6">
          Travel, enjoy <br className="hidden md:block" /> 
          and live a new <br className="hidden md:block" /> 
          and full life
        </h1>
        
        <p className="text-[#5E6282] text-base md:text-lg mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
          Built Wicket longer admire do barton vanity itself do in it. 
          Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
        </p>
        
       
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
          <button className="bg-[#F1A501] hover:bg-[#d99500] text-white font-medium py-4 px-8 rounded-xl shadow-xl shadow-yellow-100 transition-all duration-300">
            Find out more
          </button>
          
          <button className="flex items-center gap-4 group">
            <div className="bg-[#DF6951] p-4 rounded-full shadow-lg shadow-red-100 group-hover:scale-110 transition-transform duration-300">
              <svg width="15" height="18" viewBox="0 0 15 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 9L0 17.6603L0 0.339745L15 9Z" fill="white"/>
              </svg>
            </div>
            <span className="text-[#686D77] font-medium group-hover:text-black transition-colors">Play Demo</span>
          </button>
        </div>
      </div>

    
      <div className="flex-1 relative mt-16 lg:mt-0 w-full flex justify-center">
      
        <div className="absolute -top-10 right-0 -z-10 opacity-50 lg:opacity-100">
          
        </div>
        
        <img 
          src="figma1.png" 
          alt="Traveler Girl" 
          className="w-full max-w-[600px] h-auto object-contain relative z-10"
        />
      </div>
      
    </section>
  );
};

export default Hero;