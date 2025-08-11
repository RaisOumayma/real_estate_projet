import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Floating = () => {
  return (
    <div className="floating-container">
      <div className="icon-box">
        <FaWhatsapp className="icon" />
      </div>
      <div className="icon-box">
        <FaEnvelope className="icon" />
      </div>
    </div>
  );
};

export default Floating;
