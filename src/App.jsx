import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Techron from "./components/Techron";
import Bigtext from "./components/Bigtext";
import Medium from "./components/Medium";
import Spacetool from "./components/Spacetool";
import Creating from "./components/Creating";
import Incredibible from "./components/Incredibible";
import Loop from "./components/Loop";
import Footer from "./components/Footer";
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Techron />
      <Bigtext />
      <Medium />
      <Spacetool />
      <Creating />
      <Incredibible />
      <Loop />
      <Footer />
    </div>
  );
}

export default App;
