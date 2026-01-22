import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';


import Navbar from './components/Navbar';
import Footer from './components/Footer';


import Hero from './pages/Hero';
import Services from './pages/Services';

import BookTrip from './pages/BookTrip';
import Logo from "./pages/Logo";
import Newsletter from './pages/Newsletter';
import Home from "./pages/Home"
import NotFound from './pages/NotFound';


import DestinationCard from './pages/DestinationCard';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      
      <Routes>
       
        <Route path="/" element={<Home />} />
        
        
       <Route path="/destinations" element={<DestinationCard />} />
        <Route path="/hotels" element={<Hero />} /> 
        <Route path="/bookings" element={<BookTrip />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;