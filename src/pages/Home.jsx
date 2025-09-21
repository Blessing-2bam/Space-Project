
import React from "react";
import Navbar from "../component/Navbar";
import BackgroundWrapper from "../component/BackgroundWrapper";
import Hero from "../Home/HomeHero";

// Import your background image for Home
import bgHome from "../assets/background-home.jpg";

const Home = () => {
  return (
    <BackgroundWrapper image={bgHome}>
      {/* ✅ pass page="home" so Navbar gets the right style */}
      <Navbar page="home" />

      <main className="pt-20">
        <Hero />
      </main>
    </BackgroundWrapper>
  );
};

export default Home;

