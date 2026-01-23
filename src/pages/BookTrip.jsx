import React from 'react';

import { HiOutlineLocationMarker, HiOutlineCreditCard, HiOutlinePaperAirplane } from "react-icons/hi";

const steps = [
  {
    id: 1,
    title: "Choose Destination",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    iconColor: "bg-[#F1A501]",
    icon: (
      <HiOutlineLocationMarker className="w-5 h-5 text-white" />
    )
  },
  {
    id: 2,
    title: "Make Payment",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    iconColor: "bg-[#DF6951]",
    icon: (
      <HiOutlineCreditCard className="w-5 h-5 text-white" />
    )
  },
  {
    id: 3,
    title: "Reach Airport on Selected Date",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
    iconColor: "bg-[#006370]",
    icon: (
      <HiOutlinePaperAirplane className="w-5 h-5 text-white rotate-90" />
    )
  }
];

const BookTrip = () => {
  return (
    <section className="py-20 px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      
      <div>
        <h3 className="text-[#5E6282] font-semibold text-lg mb-2">Easy and Fast</h3>
        <h2 className="text-[#181E4B] text-4xl md:text-5xl font-bold mb-10 leading-tight">
          Book Your Next Trip <br /> In 3 Easy Steps
        </h2>

        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.id} className="flex gap-5">
              <div className={`${step.iconColor} w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg`}>
                {step.icon}
              </div>
              <div>
                <h4 className="text-[#5E6282] font-bold text-base">{step.title}</h4>
                <p className="text-[#5E6282] text-sm max-w-sm mt-1 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex justify-center items-center">
       
        <div className="absolute top-0 right-10 w-64 h-64 bg-blue-300 rounded-full filter blur-[100px] opacity-20 -z-10"></div>
        
      
        <div className="bg-white p-6 rounded-[26px] shadow-2xl w-full max-w-[370px] relative z-10">
          <img 
            src="Rectangle 17.png" 
            alt="Trip to Greece" 
            className="w-full h-40 object-cover rounded-3xl mb-6"
          />
          <h4 className="text-[#080809] font-bold text-lg mb-2">Trip To Greece</h4>
          <p className="text-[#84829A] text-sm mb-4">14-29 June | by Robbin joseph</p>
          
          <div className="flex gap-3 mb-6">
            <span className="bg-[#F5F5F5] p-3 rounded-full text-xs">🌿</span>
            <span className="bg-[#F5F5F5] p-3 rounded-full text-xs">🗺️</span>
            <span className="bg-[#F5F5F5] p-3 rounded-full text-xs">📍</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 text-[#84829A] text-sm font-medium">
              <span>👥 24 people going</span>
            </div>
            <button className="text-red-400">❤️</button>
          </div>

         
          <div className="absolute -right-10 md:-right-20 bottom-16 bg-white p-5 rounded-2xl shadow-2xl border border-gray-50 flex gap-4 w-[250px] z-20">
            <div className="w-12 h-12 bg-blue-100 rounded-full overflow-hidden shrink-0">
               <img src="image 32.png" className="w-full h-full object-cover" alt="Rome" />
            </div>
            <div className="w-full">
              <p className="text-[#84829A] text-[10px] font-medium uppercase">Ongoing</p>
              <h5 className="text-[#080809] font-bold text-sm mb-1">Trip to rome</h5>
              <p className="text-xs text-[#080809] mb-2 font-medium">
                <span className="text-purple-600">40%</span> completed
              </p>
              <div className="w-full h-1.5 bg-gray-100 rounded-full">
                <div className="bg-purple-600 h-full w-[40%] rounded-full transition-all duration-1000"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default BookTrip;