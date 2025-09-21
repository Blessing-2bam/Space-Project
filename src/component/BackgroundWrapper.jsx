// src/components/BackgroundWrapper.jsx
import React from "react";

const BackgroundWrapper = ({ image, children }) => {
  return (
    <div
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        fontFamily: "'Cormorant Upright', serif",
      }}
    >
      {children}
    </div>
  );
};

export default BackgroundWrapper;
