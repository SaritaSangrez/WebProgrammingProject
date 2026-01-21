import React from "react";

import Header from "../components/homeComp/header";
import Hero from "../components/aboutcomp/hero";
import Team from "../components/aboutcomp/team";
import Mission from "../components/aboutcomp/mission";
import FunFacts from "../components/aboutcomp/funfacts";
import Footer from "../components/homeComp/footer";



const About = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Team />
      <Mission />
      <FunFacts />
      <Footer/>
     
    </div>
  );
};

export default About;