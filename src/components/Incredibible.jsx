import React from 'react'
import img11 from "../assets/images/img11.svg";
import img3 from "../assets/images/img3.svg";
import img4 from "../assets/images/img4.svg";
import img44 from "../assets/images/img44.svg";

const Incredibible = () => {
  return (
    <div>
      <div className="text-white text-center pb-6">
        <h1 className="text-[44px]">Our incredible team</h1>
        <p>
          meet the people powering innovation, Collaboration, and extraordinary{" "}
          <br />
          results everyday
        </p>
      </div>
      <div className="flex justify-center items-center gap-4">
        <div className="text-center border border-gray-500 rounded-[30px]">
          <img src={img11} alt="" />
          <h1 className="text-white pt-2">Lizarius Ghuna</h1>
          <p className="text-[#B1B1B1]"> Cosmos head & co founder</p>
        </div>
        <div className="text-center border border-gray-500 rounded-[30px]">
          <img src={img3} alt="" />
          <h1 className="text-white pt-2">Mehek Chopra</h1>
          <p className="text-[#B1B1B1]">Lead satellite</p>
        </div>
        <div className="text-center border border-gray-500 rounded-[30px]">
          <img src={img4} alt="" />
          <h1 className="text-white pt-2">Fred Thomas</h1>
          <p className="text-[#B1B1B1]">Bio-tech specialist</p>
        </div>
        <div className="text-center border border-gray-500 rounded-[30px]">
          <img src={img44} alt="" />
          <h1 className="text-white pt-2">Harry James</h1>
          <p className="text-[#B1B1B1]">Lead quantum processor</p>
        </div>
      </div>
    </div>
  );
}

export default Incredibible