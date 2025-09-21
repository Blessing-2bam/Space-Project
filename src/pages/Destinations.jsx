import React from "react";


import BackgroundWrapper from "../component/BackgroundWrapper";
import DesHero from "../Destination/DestinationHero.jsx";

// Import your background image for Home
import bgHome from "../assets/background-destination.jpg";
import Navbar from "../component/Navbar";



const Destinations = () => {
  return (
    <BackgroundWrapper image={bgHome}>
      <Navbar page="destination"/>
      <main className="pt-20">
        <DesHero />
      </main>
      
    </BackgroundWrapper>
  );
};

export default Destinations;
