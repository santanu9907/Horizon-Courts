import React from "react";
import { MdArrowOutward } from "react-icons/md";

const Buttomtext = () => {
  return (
    <div>
      <div className="buttomText">
        <div className="leftText">
          <div className="Textleft">
            <p>Train with real professionals.</p>
            <p>Get the real result.</p>
          </div>
          <div className="imgleft">
            <img
              src="https://media.istockphoto.com/id/1311330212/photo/i-am-getting-better-day-by-day.jpg?s=1024x1024&w=is&k=20&c=32eBHY8ZR3fDpPG0auEaseVv8VaUjDeLEQVbTYb661w="
              alt=""
              className="img1"
            />
            <img
              src="https://media.istockphoto.com/id/2256001123/photo/portrait-of-young-woman-standing-confidently-with-arms-crossed-indoors.jpg?s=612x612&w=0&k=20&c=0UmEP8JEXd51wPBXsVoibM4N-CBEMTr1HXv62Cj5IW8="
              alt=""
              className="img3"
            />
            <img
              src="https://media.istockphoto.com/id/1295916972/photo/soccer-is-my-life.jpg?s=612x612&w=0&k=20&c=guzwlNJcEdww9F_3or-nsmafsn9M_dqxYL7v81uoAQA="
              alt=""
              className="img2"
            />
          </div>
        </div>
        <div className="rightText">
          <p>
            Instagram <MdArrowOutward />
          </p>
          <p>
            Facebook <MdArrowOutward />
          </p>
          <p>
            Tik Tok <MdArrowOutward />
          </p>
        </div>
      </div>
    </div>
  );
};

export default Buttomtext;
