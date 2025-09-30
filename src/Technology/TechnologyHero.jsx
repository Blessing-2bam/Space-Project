import React from "react";
import { Link, useParams } from "react-router-dom";
import "./Technology.css";

// Import images
import launchVehicle from "../assets/image-launch-vehicle.jpg";
import spaceCapsule from "../assets/image-space-capsule-portrait.jpg";
import spacePort from "../assets/image-spaceport-portrait.jpg";

// Data for each technology
const techData = {
  1: {
    title: "LAUNCH VEHICLE",
    description: `A launch vehicle or carrier rocket is a rocket-propelled vehicle
      used to carry a payload from Earth's surface to space, usually to
      Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful
      in operation. Standing 150 metres tall, it's quite an awe-inspiring
      sight on the launch pad!`,
    image: launchVehicle,
  },
  2: {
    title: "SPACEPORT",
    description: `A spaceport or cosmodrome is a site for launching or receiving
      spacecraft. Based in the famous Cape Canaveral, our spaceport is
      ideally situated to take advantage of the Earth’s rotation for launch.`,
    image: spacePort,
  },
  3: {
    title: "SPACE CAPSULE",
    description: `A space capsule is an often-crewed spacecraft that uses a blunt-body
      reentry capsule to reenter the Earth's atmosphere without wings. Our
      capsule is where you'll spend time during flight.`,
    image: spaceCapsule,
  },
};

const TechnologyHero = () => {
  const { id } = useParams(); // URL param: /technology/2 → "2"
  const currentId = id || "1"; // default to "1"
  const { title, description, image } = techData[currentId];

  return (
    <div>
      {/* Header */}
      <div className="tech-firstdiv">
        <h2>
          <span>03</span> SPACE LAUNCH 101
        </h2>
      </div>

      {/* Main Content */}
      <div className="tech-overall-firstdiv">
        {/* Left side navigation */}
        <div className="tech-firstdiv">
          <Link
            to="/technology"
            className={currentId === "1" ? "active-link" : ""}
          >
            1
          </Link>
          <br />
          <Link
            to="/technology/2"
            className={currentId === "2" ? "active-link" : ""}
          >
            2
          </Link>
          <br />
          <Link
            to="/technology/3"
            className={currentId === "3" ? "active-link" : ""}
          >
            3
          </Link>
          <br />
        </div>

        {/* Text content */}
        <div >
          <h4>THE TERMINOLOGY...</h4>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        {/* Image */}
        <div className="tech-image-wrapper">
          <img src={image} alt={title} className="tech-image" />
        </div>
      </div>
    </div>
  );
};

export default TechnologyHero;

