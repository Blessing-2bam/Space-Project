import React from 'react'

import bgHome from '../assets/background-crew.jpg'
import CrewHero from '../Crew/CrewHero.jsx'
import BackgroundWrapper from "../component/BackgroundWrapper"; 
import Navbar from '../component/Navbar'



const Crew = () => {
  return (
    <div>
    <BackgroundWrapper image={bgHome}>
      <Navbar page="crew"/>
      <main className="pt-20">
        <CrewHero />
      </main>
      
    </BackgroundWrapper>

    </div>
  )
}

export default Crew