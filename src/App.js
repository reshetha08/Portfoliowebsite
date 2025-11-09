import React from "react";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ExperienceEducation from "./components/ExperienceEducation";
import Footer from "./components/Footer";

import "./styles/App.module.css";

function App() {
  return (
    <>
      <Hero />
      <main>
        <Skills />
        <Projects />
        <ExperienceEducation />
      </main>
      <Footer />
    </>
  );
}

export default App;

