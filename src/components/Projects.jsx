import React, { useEffect, useState } from "react";
import { easeInOut, motion, stagger, AnimatePresence } from "motion/react";

function Projects() {
  const [current, setCurrent] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    function updateCards() {
      if (window.innerWidth < 768) setCardsPerPage(1);
      else if (window.innerWidth < 1024) setCardsPerPage(2);
      else setCardsPerPage(3);
    }
    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  const myProjects = [
    {
      title: "AirDopes Website",
      content:
        "Developed a frontend-only Airdopes-inspired website using React and Tailwind CSS, featuring subtle animations and responsive UI components.",
      stack: "Node.js, Express.js, MongoDB, EJS",
      github: "https://github.com/Sahasra-iiits/AirDops_Website",
    },
    {
      title: "URL Shortener",
      content:
        "Built a full-stack REST API-driven URL shortener handling 500+ entries; automated redirection and tracked per-link click analytics in real time.",
      stack: "Node.js, Express.js, MongoDB, EJS",
      github: "https://github.com/Sahasra-iiits/URL_Shortener_",
    },
    {
      title: "Profile Card Generator",
      content:
        "Engineered a client-side profile card web app users to instantly generate and download shareable cards with zero server dependency.",
      stack: "HTML, CSS, JavaScript, VS code, html2canvas, download.js.",
      github: "https://github.com/Sahasra-iiits/Profile_Card_Generator",
    },
    {
      title: "Task Quest",
      content:
        "Gamified productivity tracker that helps users manage tasks while earning points based on task priority. Released in many versions on GitHub",
      stack: "ReactJs, Local Storage",
      github: "https://github.com/Sahasra-iiits/TaskQuest",
    },
    {
      title: "Basic House Rental Website",
      content:
        "My first website using technologies i learnt, a minimal house rental websites, which shows all rental properties",
      stack: "HTML, CSS, JS",
      github: "https://github.com/Sahasra-iiits/Basic-House-Rental-Website",
    },
    {
      title: "Depression Detection EEG-signals",
      content:
        "A 2-phase quiz app that is developed as a part of collecting EEG data for Depression Detection of students during exam.",
      stack: "ReactJs, NodeJS, ExpressJS",
      github:
        "https://github.com/Sahasra-iiits/Depression-detection-EEG-Signals",
      live: "",
    },
  ];

  function goLeft() {
    if (current > 0) {
      setCurrent((prev) => prev - cardsPerPage);
    }
  }
  function goRight() {
    if (current + cardsPerPage < myProjects.length) {
      setCurrent((prev) => prev + cardsPerPage);
    }
  }

  const parent = {
    hidden: {},
    show: {},
    exit: {},
  };
  const child = {
    hidden: {
      opacity: 0,
      y: -30,
    },
    show: {
      opacity: 1,
      y: 0,
    },
    exit: {
      opacity: 0,
      y: 30,
    },
  };

  return (
    <div
      id="projects"
      className="px-5 md:px-20 xl:px-35 py-12 md:py-16 w-full flex flex-col justify-center"
    >
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: 0.2, ease: easeInOut }}
        className="flex flex-row justify-between items-center mb-8 md:mb-10"
      >
        <div>
          <h1 className="md:text-4xl text-2xl mb-2">
            <b>My Projects</b>
          </h1>
          <p className="text-sm md:text-base text-neutral-500">
            Selected work built with modern web technologies.
          </p>
        </div>
        <div className="flex flex-row items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 mr-2">
            {Array.from({
              length: Math.ceil(myProjects.length / cardsPerPage),
            }).map((_, pageIdx) => {
              const isCurrentPage =
                Math.floor(current / cardsPerPage) === pageIdx;
              return (
                <button
                  key={pageIdx}
                  type="button"
                  aria-label={`Go to projects page ${pageIdx + 1}`}
                  onClick={() => setCurrent(pageIdx * cardsPerPage)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isCurrentPage
                      ? "w-6 bg-[#17a9e5]"
                      : "w-2 bg-neutral-300 hover:bg-neutral-400"
                  }`}
                />
              );
            })}
          </div>
          <button
            onClick={goLeft}
            disabled={current === 0}
            aria-label="Previous projects"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-800 text-lg font-medium cursor-pointer hover:border-neutral-800 transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
          >
            &lt;
          </button>
          <button
            onClick={goRight}
            disabled={current + cardsPerPage >= myProjects.length}
            aria-label="Next projects"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-800 bg-white text-neutral-800 text-lg font-medium cursor-pointer hover:bg-neutral-800 hover:text-white transition-colors disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-neutral-800"
          >
            &gt;
          </button>
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="show"
        exit="exit"
        variants={parent}
        transition={{
          delayChildren: stagger(0.12, {
            startDelay: 0.15,
            from: "first",
            ease: easeInOut,
          }),
        }}
        onMouseLeave={() => setHoveredCard(null)}
        className={`w-full h-fit grid ${
          cardsPerPage === 1
            ? "grid-cols-1"
            : cardsPerPage === 2
              ? "grid-cols-2"
              : "grid-cols-3"
        } gap-6`}
      >
        <AnimatePresence mode="wait">
          {myProjects.map(
            (p, idx) =>
              current <= idx &&
              idx < cardsPerPage + current && (
                <motion.div
                  variants={child}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  onMouseEnter={() => setHoveredCard(idx)}
                  className={`group relative overflow-hidden bg-white border rounded-2xl p-5 shadow-sm transition-all flex flex-col justify-between ${
                    hoveredCard === idx
                      ? "border-[#17a9e5]/70 shadow-[0_12px_28px_-10px_rgba(23,169,229,0.22)]"
                      : hoveredCard !== null
                        ? "border-neutral-200/80 opacity-85"
                        : "border-neutral-200/90"
                  }`}
                  key={idx}
                >
                  {hoveredCard === idx && (
                    <motion.div
                      layoutId="projectTopAccent"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#17a9e5] via-[#73d6ff] to-[#17a9e5]"
                    />
                  )}
                  <div>
                    <img
                      src={"/p" + (idx + 1) + ".png"}
                      alt={p.title}
                      className="aspect-video w-full object-cover rounded-xl border border-neutral-100 mb-4"
                    />
                    <h2 className="text-xl font-bold text-neutral-900 mb-2">
                      {p.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-neutral-600 mb-4">
                      {p.content}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.stack.split(",").map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200/70"
                        >
                          {tech.trim().replace(/\.$/, "")}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-row justify-end items-center pt-3 border-t border-neutral-100">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#17a9e5] hover:text-[#0284c7] text-sm font-medium transition-colors"
                      >
                        View on GitHub
                        <span className="transition-transform group-hover:translate-x-1">
                          &rarr;
                        </span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ),
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default Projects;
