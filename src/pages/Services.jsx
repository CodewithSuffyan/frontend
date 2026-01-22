import React from 'react';

const services = [
  {
    title: "Calculated Weather",
    description: "Built Wicket longer admire do barton vanity itself do in it.",
    icon: "📡", 
    active: false
  },
  {
    title: "Best Flights",
    description: "Engrossed listening. Park gate sell they west hard for the.",
    icon: "✈️",
    active: true 
  },
  {
    title: "Local Events",
    description: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
    icon: "🎤",
    active: false
  },
  {
    title: "Customization",
    description: "We deliver outsourced aviation services for military customers",
    icon: "⚙️",
    active: false
  }
];

const ServiceCard = ({ title, description, icon, active }) => {
  return (
    <div className={`relative flex flex-col items-center text-center p-8 rounded-[36px] transition-all duration-300 ${active ? 'bg-white shadow-2xl scale-105' : 'bg-transparent hover:bg-white hover:shadow-xl'}`}>
      
    
      <div className="text-6xl mb-6">
        {icon}
      </div>

     
      <h4 className="text-[#1E1D4C] text-xl font-semibold mb-4">{title}</h4>
      <p className="text-[#5E6282] text-sm leading-relaxed px-4">
        {description}
      </p>

      
      {active && (
        <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-[#DF6951] rounded-tl-[30px] rounded-br-[10px] -z-10"></div>
      )}
    </div>
  );
};

const Services = () => {
  return (
    <section className="py-20 px-6 lg:px-20">
      <div className="text-center mb-16">
        <h3 className="text-[#5E6282] font-semibold uppercase tracking-widest text-lg mb-2">Category</h3>
        <h2 className="text-[#181E4B] text-4xl md:text-5xl font-bold font-volkhov">We Offer Best Services</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;