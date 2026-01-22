import React from 'react';

const destinationsData = [
  {
    id: 1,
    city: "Rome, Italy",
    price: "$5,42k",
    duration: "10 Days Trip",
    image: "Rectangle 14.png" 
  },
  {
    id: 2,
    city: "London, UK",
    price: "$4.2k",
    duration: "12 Days Trip",
    image: "Rectangle 15.png"
  },
  {
    id: 3,
    city: "Full Europe",
    price: "$15k",
    duration: "28 Days Trip",
    image: "Rectangle 16.png"
  }
];

// 1. Ye sirf aik single card dikhaye ga
const SingleCard = ({ city, price, duration, image }) => {
  return (
    <div className="bg-white rounded-[24px] shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden group">
      <div className="h-[320px] overflow-hidden">
        <img 
          src={image} 
          alt={city} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6 text-[#5E6282] font-medium">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg text-[#1E1D4C]">{city}</span>
          <span>{price}</span>
        </div>
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.1667 0.833328L0.833328 8.33333L8.33333 11.6667L11.6667 19.1667L19.1667 0.833328Z" fill="black"/>
          </svg>
          <span className="text-sm">{duration}</span>
        </div>
      </div>
    </div>
  );
};

// 2. Ye Main Component hai jo export ho raha hai
const DestinationCard = () => {
  return (
    <section className="py-20 px-6 lg:px-20 bg-white">
      <div className="text-center mb-16">
        <h3 className="text-[#5E6282] font-semibold uppercase tracking-widest text-lg mb-2">Top Selling</h3>
        <h2 className="text-[#181E4B] text-4xl md:text-5xl font-bold">Top Destinations</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {destinationsData.map((item) => (
          <SingleCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default DestinationCard;