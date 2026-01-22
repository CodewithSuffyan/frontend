import React from "react";
import Hero from "./Hero";
import Services from "./Services";

import BookTrip from "./BookTrip";
import Logo from "./Logo";
import Newsletter from "./Newsletter";
import DestinationCard from "./DestinationCard";
const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <DestinationCard />
      <BookTrip />
      <Logo />
      <Newsletter />
    </>
  );
};
export default Home;