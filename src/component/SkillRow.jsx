import React from "react";
import Dot from "./Dot";

const SkillRow = ({ label, value, total }) => {
  return (
    <div className="skillrow">
      <span>{label}</span>
      <Dot total={total} />
      <span>{value}</span>
    </div>
  );
};

export default SkillRow;
