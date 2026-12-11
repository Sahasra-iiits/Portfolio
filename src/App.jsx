import React, { useRef } from "react";
import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Footer from "./components/Footer";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { motion, LayoutGroup, useScroll } from "motion/react";
import Education from "./components/Education";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";

function App() {
  const heroAboutRef = useRef(null);
  const aboutTargetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroAboutRef,
    offset: ["start start", "end end"],
  });

  return (
    <LayoutGroup>
      <motion.div
        className="flex flex-col items-center w-full min-h-screen"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(99, 76, 76, 0.5) 1px, transparent 0)",
          backgroundSize: "30px 30px",
          backgroundRepeat: "repeat",
        }}
      >
        <Navbar />
        <div ref={heroAboutRef} className="w-full relative">
          <Hero
            scrollYProgress={scrollYProgress}
            aboutTargetRef={aboutTargetRef}
          />
          <div
            id="about"
            className="lg:h-[90px] md:h-[60px] h-[30px] w-full md:border-t-10 border-t-5 border-[#17a9e5] rounded-t-[90%] bg-neutral-800 relative z-0"
          ></div>
          <About targetRef={aboutTargetRef} />
        </div>
        <Skills />
        <Projects />
        <Education />
        <Highlights />
        <Contact />
        <Footer />
      </motion.div>
    </LayoutGroup>
  );
}

export default App;
