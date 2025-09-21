import React from 'react'

import TechnologyHero from "../Technology/TechnologyHero";
import Navbar from "../component/Navbar";
import BackgroundWrapper from "../component/BackgroundWrapper";
import bgHome from '../assets/background-technology.jpg'

const Technology = () => {
  return (
    <BackgroundWrapper image={bgHome}>
      {/* ✅ pass page="technology" so Navbar gets the right style */}
      <Navbar page="technology" />

      <main className="pt-20">
        <TechnologyHero />
      </main>
    </BackgroundWrapper>
  )
}

export default Technology