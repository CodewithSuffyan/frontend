import React from "react";
import Hero from "./Hero";
import Services from "./Services";
import Destinations from "./DestinationCard";
import BookTrip from "./BookTrip";
import Logo from "./Logo";
import Newsletter from "./Newsletter";
const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <Destinations />
      <BookTrip />
      <Logo />
      <Newsletter />
    </>
  );
};
export default Home;