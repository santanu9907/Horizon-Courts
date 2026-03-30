import React from "react";

const Dot = ({ total }) => {
  return (
    <div className="dot">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="creatDot"></div>
      ))}
    </div>
  );
};

export default Dot;
