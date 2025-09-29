import React from "react";
import logo from "../assets/images/logo.svg";
import { useState } from "react";
import { IoMenu } from "react-icons/io5"
import { IoClose } from "react-icons/io5";
const Navbar = () => {
  const [showMenu, setShowMenu] = useState (false);
  const handleToggle = ()=>{
    setShowMenu(!showMenu)
  }
  
  
  return (
    <header className="hero sticky top-0 bg-black text-white border-b-1 border-b-white">
      <nav id="toTop" className="layout ">
        <div className="flex justify-between ">
          <div className="flex justify-between gap-20 ">
            <div className=" border border-[#4B4B4B] py-3 px-3 rounded-xl">
              <img src={logo} alt="" />
            </div>
            <div className="hidden md:flex justify-between items-center gap-5 lg:gap-15 border border-[#4B4B4B] py-2 px-3 rounded-xl">
              <a href="#">Home</a>
              <a href="#">Projects</a>
              <a href="#">Resources</a>
              <a href="#">Blogs</a>
              <a href="#">About</a>
            </div>
          </div>
          <div>
            <button className="text-black bg-white rounded-xl py-3 px-5">
              Sign Up
            </button>
          </div>
          <button onClick={handleToggle} className=" block md:hidden">
            {showMenu ? <IoClose size={30} /> : <IoMenu size={30} />}
          </button>
        </div>
        <nav
          className={
            showMenu
              ? "fixed left-0 top-0 text-white bg-black border-r border-gray-900 h-full w-[70%] ease-in-out duration-1000 md:hidden"
              : "fixed left-[-100%] md:hidden"
          }
        >
          <div className="uppercase p-15 flex flex-col gap-4 ">
            <h1 className="border-b cursor-pointer">Home</h1>
            <h1 className="border-b cursor-pointer">Project</h1>
            <h1 className="border-b cursor-pointer">Resources</h1>
            <h1 className="border-b cursor-pointer">Blogs</h1>
            <h1 className="border-b cursor-pointer">About</h1>
          </div>
        </nav>
      </nav>
    </header>
  );
};

export default Navbar;
