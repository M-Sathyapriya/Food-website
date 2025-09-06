import React from "react";
import banner2 from "../Assets/Returnimage.jpg";

const Returnsection = () => {
  return (
    <div style={{ position: "relative", height: "80vh" }}>
      {/* Overlay Text */}
      <div
        style={{
          position: "absolute",
          zIndex: 10,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          textAlign: "center",
          fontSize: "3rem",
          fontWeight: "bold",
          fontFamily: "Poppins, sans-serif",
          textShadow: "2px 2px 10px rgba(0,0,0,0.7)",
        }}
      >
         Easy Returns When We Don't Meet Your Expectations
      </div>

      {/* Single Image */}
      <img
        src={banner2}
        alt="Hero Banner"
        style={{
          width: "100%",
          height: "80vh",
          objectFit: "cover",
        }}
      />
    </div>
  );
};

export default Returnsection; 
