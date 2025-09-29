import React from "react";
import Power1 from "../assets/images/power1.svg";
import Power2 from "../assets/images/power2.svg";
import Power3 from "../assets/images/power3.svg";
import CheckCircle from "../assets/images/CheckCircle.svg";
import space from "../assets/images/space.svg";
import moonwatch from "../assets/images/moonwatch.svg";

const Spacetool = () => {
  return (
    <main>
      <section className="mt-[170px] text-white layout flex flex-col lg:flex-row justify-between gap-20  items-center">
        <img src={space} alt="" />
        <div>
          <h1 className="herofont text-3xl md:text-[58px] leading-20">
            K2-11 Satellite Launch
          </h1>
          <p className="text-[#B1B1B1] my-3 ">
            Lifting the future: K2-11 has launched — unlocking new frontiers in
            space communication and earth observation.
          </p>
          <div className="flex flex-col gap-1">
            <div className="flex gap-3 items-center">
              <img src={CheckCircle} alt="" />
              <p>Over 100,000 viewers participated live</p>
            </div>
            <div className="flex gap-3 items-center">
              <img src={CheckCircle} alt="" />
              <p>Led by Liz.co & NASA scientists.</p>
            </div>
            <div className="flex gap-3 items-center">
              <img src={CheckCircle} alt="" />
              <p>Lunar surface data for joint research on future missions.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-[100px] text-white layout flex flex-col lg:flex-row-reverse justify-between gap-20  items-center">
        <img src={moonwatch} alt="" />
        <div>
          <h1 className="herofont text-3xl md:text-[58px] leading-20">
            Moon watch view with NASA
          </h1>
          <p className="text-[#B1B1B1] my-3 ">
            Under the gaze of the Moon, we partnered with NASA to bring space
            closer than ever — a night of discovery, wonder, and breakthrough
            moments.
          </p>
          <div className="flex flex-col gap-1">
            <div className="flex gap-3 items-center">
              <img src={CheckCircle} alt="" />
              <p>Educational Outreach</p>
            </div>
            <div className="flex gap-3 items-center">
              <img src={CheckCircle} alt="" />
              <p>Data Collaboration</p>
            </div>
            <div className="flex gap-3 items-center">
              <img src={CheckCircle} alt="" />
              <p>Real-Time Public Engagement</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Spacetool;
