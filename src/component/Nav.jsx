import React from "react";
import { MdArrowOutward } from "react-icons/md";

const Nav = () => {
  return (
    <div className="Nav">
      <div className="font-medium text-xl">Horizon Courts</div>
      <div className="flex flex-row flax-1 gap-20 justify-center text-md">
        <a href="#">About Us</a>
        <a href="#">Services</a>
        <a href="#">Coaches</a>
        <a href="#">Event</a>
        <a href="#">Contracts</a>
      </div>
      <div className="bg-black  rounded-full text-white button flex items-center gap-1">
        Book Now <MdArrowOutward />
      </div>
    </div>
  );
};

export default Nav;
