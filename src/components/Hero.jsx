import React from "react";
import { easeInOut, motion } from "motion/react";
import Laptop from "./Laptop";
import img from "../assets/mouse.png";

function Hero({ scrollYProgress, aboutTargetRef }) {
  return (
    <motion.div
      id="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="flex md:flex-row flex-col md:mb-0 mb-10 w-full min-h-[85vh] md:h-[85vh] pt-24 md:pt-0 md:gap-4 gap-15 items-center justify-center "
    >
      <motion.div className="flex flex-col items-start justify-center w-full md:w-1/2 xl:pl-50 lg:pl-25 md:pl-20 px-6 md:pr-0">
        <p className="lg:text-6xl md:text-5xl text-4xl text-left mb-4">
          Hello, There!
        </p>
        <p className="lg:text-5xl md:text-3xl text-3xl mt-2 mb-2">
          I&apos;m{" "}
          <b className="text-[#17a9e5] tracking-tight">Sahasra Gubba</b>
        </p>
        <p className="text-sm md:text-base font-semibold uppercase tracking-widest text-neutral-800 mb-4">
          Full Stack Developer
        </p>
        <p className="text-sm md:text-base text-neutral-700 max-w-lg mb-6">
          I love crafting responsive, interactive, and user-focused web
          experiences with React and modern JavaScript.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-full bg-neutral-800 text-neutral-100 text-sm font-medium hover:bg-neutral-900 transition-colors shadow-sm"
          >
            View Projects
          </a>
          <a
            href="/RESUME_5_11.pdf"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-white text-neutral-800 border border-neutral-300 text-sm font-medium hover:border-[#17a9e5] hover:text-[#17a9e5] transition-colors shadow-sm"
          >
            View Resume
          </a>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: easeInOut }}
        className="w-full md:w-1/2 flex items-center justify-center lg:gap-8 md:gap-4 relative z-30"
      >
        <Laptop
          scrollYProgress={scrollYProgress}
          aboutTargetRef={aboutTargetRef}
        />
        <img
          src={img}
          alt=""
          className="h-13 rotate-z-90 mt-50 md:block hidden"
        />
      </motion.div>
    </motion.div>
  );
}

export default Hero;
