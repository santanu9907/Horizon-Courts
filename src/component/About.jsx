import React from "react";
import AboutCard from "./AboutCard";

const About = () => {
  return (
    <div>
      <div className="about">
        <div className="title">
          <span>About Horizon</span>
        </div>
        <div className="aboutTitle">
          <p>
            At Horizon, we don't just play tennis we live it. Since 2021, our
            club has been a home for players of all levels, from eager beginners
            to seasoned pros.
          </p>
        </div>
      </div>
      <AboutCard />
      <div className="moreAbout">
        <div className="list1">
          <h1>A few more facts about us in numbers</h1>
        </div>
        <div className="line2">
          <div>
            <h1>12000+</h1>
            <p>Hours of play annually</p>
          </div>
          <div>
            <h1>89%</h1>
            <p>Players Retention rate</p>
          </div>
          <div>
            <h1>1200+</h1>
            <p>Active Members</p>
          </div>
          <div>
            <h1>125+</h1>
            <p>Annual Tournaments</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
