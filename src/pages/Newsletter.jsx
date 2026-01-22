import React from 'react';

const Newsletter = () => {
  return (
    <section className="relative py-20 px-6 lg:px-20">
      
      <div className="relative max-w-6xl mx-auto bg-[#DFD7F9] bg-opacity-20 rounded-tl-[120px] rounded-3xl p-10 md:p-20 overflow-hidden">
        
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full -mr-10 -mt-10 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-100 rounded-full -ml-20 -mb-20 opacity-30"></div>

       
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-[#5E6282] text-2xl md:text-4xl font-bold leading-snug mb-10">
            Subscribe to get information, latest news and other <br className="hidden md:block" /> interesting offers about Jadoo
          </h2>

         
          <form className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="relative w-full md:w-96">
             
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-orange-400 outline-none shadow-sm"
              />
            </div>

            <button 
              type="submit" 
              className="w-full md:w-auto bg-[#FF946D] hover:bg-[#ff7b4d] text-white font-semibold py-4 px-10 rounded-xl transition-all shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
        
       
        <div className="absolute -top-4 -right-4 bg-gradient-to-tr from-[#5E3BE1] to-[#7154E4] p-4 rounded-full shadow-xl hidden lg:block">
           <svg className="w-6 h-6 text-white transform rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
           </svg>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;