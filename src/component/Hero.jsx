import React from "react";

import heroImg from "../assets/hero.png";
import Buttomtext from "./Buttomtext";

const Hero = () => {
  return (
    <div>
      <div id="img">
        <img src={heroImg} alt="" />
        <div id="HeroText">
          <div className="h1">
            <h1>Unleash Your Inner Champion Today.</h1>
            <h1>All In One Place</h1>
          </div>
          <div className="h4">
            <h4>
              Join the ultimate tennis Experience -- where passion meets
              performance
            </h4>
            <h4>and every swings brings you closer to victory</h4>
          </div>
          <div className="button">Start your own journey</div>
        </div>
        <Buttomtext />
      </div>
    </div>
  );
};

export default Hero;
