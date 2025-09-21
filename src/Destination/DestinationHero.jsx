import React, { useState } from "react";
import moonImg from "../assets/image-moon.png";
import marsImg from "../assets/image-mars.png";
import europaImg from "../assets/image-europa.png";
import titanImg from "../assets/image-titan.png";
import "./DestinationHero.css";

const DestinationHero = () => {
  // ✅ All destination data
  const destinations = {
    Moon: {
      image: moonImg,
      description:
        "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
      distance: "384,400 KM",
      travelTime: "3 DAYS",
    },
    Mars: {
      image: marsImg,
      description:
        "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
      distance: "225 MIL. KM",
      travelTime: "9 MONTHS",
    },
    Europa: {
      image: europaImg,
      description:
        "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a little ice skating and exploration.",
      distance: "628 MIL. KM",
      travelTime: "3 YEARS",
    },
    Titan: {
      image: titanImg,
      description:
        "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a bit colder!). Fly through its thick haze and enjoy the methane lakes.",
      distance: "1.6 BIL. KM",
      travelTime: "7 YEARS",
    },
  };

  // ✅ State to track selected destination
  const [selected, setSelected] = useState("Moon");

  return (
    <div className="destination-container">
      {/* Heading */}
      <div className="firstdiv">
        <h2>
          <span>01</span>PICK YOUR DESTINATION
        </h2>
      </div>

      {/* Destination Section */}
      <div className="moonoveralldiv">
        {/* Left side - Image */}
        <div>
          <img
            src={destinations[selected].image}
            alt={selected}
            className="destination-img"
          />
        </div>

        {/* Right side - Info */}
        <div className="overalllist">
          {/* Tabs for destinations */}
          <ul>
            {Object.keys(destinations).map((name) => (
              <li key={name}>
                <button
                  onClick={() => setSelected(name)}
                  className={selected === name ? "active" : ""}
                >
                  {name.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>

          <h1>{selected.toUpperCase()}</h1>
          <p>{destinations[selected].description}</p>

          <hr />

          {/* Stats Section */}
          <div className="moonflex">
            <div className="moonflexdiv">
              <p>AVG. DISTANCE</p>
              <h2>{destinations[selected].distance}</h2>
            </div>

            <div className="moonflex-subdiv">
              <p>EST. TRAVEL TIME</p>
              <h2>{destinations[selected].travelTime}</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationHero;
