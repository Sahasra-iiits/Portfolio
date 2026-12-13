import React from "react";
import { motion, easeInOut, stagger } from "motion/react";

function About({ targetRef }) {
  const parent = {
    hidden: {},
    show: {},
  };

  const child = {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0 },
  };

  const quickFacts = [
    { label: "Core Focus", value: "Full Stack Web" },
    { label: "Exploring", value: "AI & ML" },
    { label: "Status", value: "Open to Opportunities", pulse: true },
  ];

  return (
    <div className="bg-neutral-800 px-2 py-12 md:py-16 min-h-[65vh] md:min-h-[75vh] lg:min-h-[85vh] w-full flex min-[850px]:flex-row flex-col items-center justify-center mb-15">
      <motion.div
        variants={parent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          delay: 0.1,
          ease: easeInOut,
          delayChildren: stagger(0.18, { from: "first", ease: "easeOut" }),
        }}
        className="flex flex-col items-start min-[850px]:w-3/5 w-full px-5 md:px-15 min-[850px]:pl-12 min-[850px]:pr-4 lg:pl-20 lg:pr-8 xl:px-35 text-neutral-100"
      >
        <motion.span
          variants={child}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#73d6ff] mb-3"
        >
          <span className="h-[2px] w-6 bg-[#17a9e5] rounded-full" />
          About Me
        </motion.span>

        <motion.h1
          variants={child}
          className="lg:text-4xl md:text-3xl text-2xl mb-6"
        >
          <b>Professional Overview</b>
        </motion.h1>

        <motion.p
          variants={child}
          className="text-sm md:text-base lg:text-lg leading-relaxed text-neutral-300 mb-4"
        >
          I&apos;m <b className="text-[#73d6ff]">Sahasra</b>, a Computer Science
          student at <b className="text-[#73d6ff]">IIIT Sri City</b> with a
          passion for building modern, responsive, and user-centric web
          applications. I enjoy transforming ideas into clean, interactive
          digital experiences using{" "}
          <b className="text-[#73d6ff]">
            React, JavaScript, Tailwind CSS, Node.js, and MongoDB
          </b>
          .
        </motion.p>

        <motion.p
          variants={child}
          className="text-sm md:text-base lg:text-lg leading-relaxed text-neutral-300 mb-8"
        >
          Beyond web development, I&apos;m actively exploring{" "}
          <b className="text-[#73d6ff]">AI and ML</b>, applying analytical
          thinking and problem-solving skills to real-world projects. I&apos;m
          currently seeking opportunities to contribute to meaningful products
          and grow alongside experienced engineers.
        </motion.p>

        <motion.div
          variants={child}
          className="grid grid-cols-1 sm:grid-cols-3 min-[850px]:grid-cols-2 lg:grid-cols-3 gap-3 w-full"
        >
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl bg-neutral-900/70 border border-neutral-700/80 hover:border-[#17a9e5]/60 transition-colors px-4 py-3"
            >
              <p className="text-[11px] uppercase tracking-wider text-neutral-400 mb-1">
                {fact.label}
              </p>
              <p className="text-sm font-semibold text-white flex items-center gap-2">
                {fact.pulse && (
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#17a9e5] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#73d6ff]" />
                  </span>
                )}
                {fact.value}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div className="w-2/5 lg:pr-20 pr-10 hidden min-[850px]:flex items-center justify-center">
        <div ref={targetRef} className="w-full" />
      </div>
    </div>
  );
}

export default About;
