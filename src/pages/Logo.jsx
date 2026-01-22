import React from 'react';

const Logo = () => {
  const logos = [
    { id: 1, src: "logo1.png", alt: "Axon" },
    { id: 2, src: "logo2.png", alt: "Jetstar" },
    { id: 3, src: "logo3.png", alt: "Expedia" },
    { id: 4, src: "logo4.png", alt: "Qantas" },
    { id: 5, src: "logo5.png", alt: "Alitalia" },
  ];

  return (
    <div className="w-full py-20 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center lg:justify-between gap-12 lg:gap-8">
        {logos.map((logo) => (
          <div key={logo.id} className="group flex items-center justify-center">
            <img
              src={logo.src}
              alt={logo.alt}
              
              className="h-12 w-40 object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Logo;