import React from "react";
import { MdArrowOutward } from "react-icons/md";
import women from "../assets/women.jpg";
import Balls from "../assets/Balls.jpg";

const Services = () => {
  return (
    <div className="ServiceCard">
      <div className="SCard SC1">
        <div className="Stitle">
          <p>Services</p>
        </div>
        <div className="Stext">
          <p>
            Explore our full range of coaching, training, and tennis
            experiences. From first serve to match point we've got the right
            program for you.
          </p>
        </div>
        <div className="Sbotton">
          <p>Explore More</p> <MdArrowOutward />
        </div>
      </div>

      <div className="SCard SC2">
        <img src={women} alt="" />
        <div className="stext1">Training Programs</div>
        <div className="stext2">
          <div className="stext">
            <p>Programs designed for all ages and abilities</p>
          </div>
          <div className="slogo">
            <MdArrowOutward />
          </div>
        </div>
      </div>

      <div className="SCard SC3">
        <div className="first">
          <img src={Balls} alt="" />
          <div className="tags">
            <p>Court Access</p>
          </div>
          <div className="msg">
            <p>Hourly Court Rental</p>
          </div>
        </div>
        <div className="part2">
          <p>
            Step into a place built for player - to grow,complete,and thrive
          </p>
        </div>
      </div>
    </div>
  );
};

export default Services;
