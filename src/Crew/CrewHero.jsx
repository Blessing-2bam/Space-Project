import React, { useState } from "react";
import "./CrewHero.css";

// Import images
import anoushehImg from "../assets/image-anousheh-ansari.png";
import markImg from "../assets/image-mark-shuttleworth.webp";
import douglasImg from "../assets/image-douglas-hurley.png";
import victorImg from "../assets/image-victor-glover.png";

const CrewHero = () => {
  const crewMembers = [
    {
      role: "FLIGHT ENGINEER",
      name: "ANOUSHEH ANSARI",
      description:
        "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. She was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
      image: anoushehImg,
    },
    {
      role: "MISSION SPECIALIST",
      name: "MARK SHUTTLEWORTH",
      description:
        "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu OS. He became the first South African to travel to space as a tourist.",
      image: markImg,
    },
    {
      role: "COMMANDER",
      name: "DOUGLAS HURLEY",
      description:
        "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot, and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
      image: douglasImg,
    },
    {
      role: "PILOT",
      name: "VICTOR GLOVER",
      description:
        "Victor Glover was the pilot on the first operational flight of the SpaceX Crew Dragon to the ISS. He is a U.S. Navy commander and F/A-18 pilot, and served as a flight engineer on Expedition 64.",
      image: victorImg,
    },
  ];

  const [current, setCurrent] = useState(0);

  return (
    <div>
      {/* Heading */}
      <div className="crew-firstdiv">
        <h2>
          <span>02</span> MEET YOUR CREW
        </h2>
      </div>

      {/* Slider */}
      <div className="crew-slider-container">
        {crewMembers.map((member, index) => (
          <div
            key={index}
            className={`crew-overall-firstdiv ${
              index === current ? "active" : "hidden"
            }`}
          >
            <div className="crew-overall-firstdivwriting">
              <h2>{member.role}</h2>
              <h1>{member.name}</h1>
              <p>{member.description}</p>
            </div>
            <div>
              <img src={member.image} alt={member.name} />
            </div>
          </div>
        ))}

        {/* Dots */}
        <div className="crew-dots">
          {crewMembers.map((_, index) => (
            <span
              key={index}
              className={`crew-dot ${index === current ? "active" : ""}`}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CrewHero;
