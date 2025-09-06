import React from "react";
import banner3 from "../Assets/Termsimage.jpg";

const Termsection = () => {
  return (
    <div style={{ position: "relative", height: "70vh" }}>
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
       Your Order, Our Commitment
      </div>

      {/* Single Image */}
      <img
        src={banner3}
        alt="Hero Banner"
        style={{
          width: "100%",
          height: "70vh",
          objectFit: "cover",
        }}
      />
    </div>
  );
};

export default Termsection; 
