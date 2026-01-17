import React from "react";
import Header from "./header/Header";
import Hero from "./hero/Hero";
import About from "./about/About";
import Experience from "./experience/Experience";   // ⬅ NEW
import Skills from "./skills/Skills";
import Projects from "./projects/Projects";
import Contact from "./contact/Contact";
import Footer from "./footer/Footer";

export default function Portfolio() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />    {/* NEW SECTION */}
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
