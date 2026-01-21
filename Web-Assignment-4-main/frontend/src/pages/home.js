import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/homeComp/header";
import Footer from "../components/homeComp/footer";
import Hero from "../components/homeComp/hero";
import Highlights from "../components/homeComp/highlight";
import AskAI from "../components/homeComp/askai";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <button 
        style={{ position: "fixed", top: 20, right: 20 }} 
        onClick={() => navigate("/login")} >
        Admin Login
      </button>
      <Header />
      <Hero />
      <Highlights />
      <AskAI /> {/* AI Chat Section */}
      <Footer />
    </div>
  );
};

export default Home;
