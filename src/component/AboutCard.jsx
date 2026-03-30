import React from "react";
import tennisCourt from "../assets/tennis_logo.png";
import Men from "../assets/menWithYogamate.jpg";
import SkillRow from "./SkillRow";

const AboutCard = () => {
  return (
    <div className="AboutCard">
      <div className="Card _1">
        <img src={tennisCourt} alt="" />
        <p>
          Professional hard courts with tournament-grade lighting & climate
          control play in perfect conditions, in any season.
        </p>
        <div className="Switch">
          <div className="toggle">
            <div className="circle"></div>
          </div>
          <p>Game Mode</p>
        </div>
      </div>
      <div className="Card _2">
        <img src={Men} alt="" />
        <div className="text2">Private & Group Lessons</div>
      </div>
      <div className="Card _3">
        <div className="first">
          <h1>100+</h1>
          <h3>Pro Coaches</h3>
          <p>
            Certified professionals ready to boost your game from first serve to
            tournament level.
          </p>
        </div>
        <div className="second">
          <SkillRow label="Beginner" value={55} total={10} />
          <SkillRow label="Intermediate" value={40} total={8} />
          <SkillRow label="Intermediate" value={35} total={7} />
        </div>
      </div>
    </div>
  );
};

export default AboutCard;
