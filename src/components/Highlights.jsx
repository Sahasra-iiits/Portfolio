import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaTrophy, FaAward, FaCodeBranch } from "react-icons/fa";

function Highlights() {
  const [active, setActive] = useState(0);

  const highlights = [
    {
      num: "01",
      badge: "International Hackathon",
      title: "2nd Runner-Up — BitNBuild 2026",
      subtitle: "BitNBuild 2026 International Hackathon",
      year: "2026",
      description:
        "Secured 2nd Runner-Up at Bit N Build '26. Selected from 60+ competing teams at the college level and represented Andhra Pradesh at the national finale in Mumbai.",
    },
    {
      num: "02",
      badge: "Hackathon",
      title: "Female Track Winner — Web3SSH 2024",
      subtitle: "Web3SSH 2024 Hackathon",
      year: "2024",
      description:
        "Won the Female Track at the Web3SSH Hackathon. Coordinated a team of 4 to develop a micro-pooled investment platform, managing task allocation, resolving bugs, contributing frontend development, and shaping project ideas.",
    },
    {
      num: "03",
      badge: "Open Source",
      title: "Contributor — GSSoC'26",
      subtitle: "GirlScript Summer of Code 2026",
      year: "2026",
      description:
        "Selected as a Contributor for GirlScript Summer of Code (GSSoC) '26 in the Open Source Track, contributing to open-source projects and collaborating with the developer community.",
    },
  ];

  const current = highlights[active];
  const ActiveIcon = current.icon;

  return (
    <div
      id="highlights"
      className="flex flex-col w-full px-5 md:px-20 xl:px-35 py-12 md:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="mb-8 md:mb-10"
      >
        <h1 className="md:text-4xl text-2xl mb-2">
          <b>Highlights &amp; Achievements</b>
        </h1>
        <p className="text-sm md:text-base text-neutral-500">
          Hackathons, open-source contributions, and milestones along the way.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-12 grid-cols-1 gap-6 ">
        <div className="md:col-span-5 flex flex-col justify-between gap-3 relative pl-5 border-l-2 border-neutral-200">
          {highlights.map((item, idx) => {
            const isActive = active === idx;
            return (
              <motion.button
                key={item.title}
                type="button"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.1 }}
                onMouseEnter={() => setActive(idx)}
                onClick={() => setActive(idx)}
                className={`relative flex-1 flex flex-col justify-center text-left rounded-xl p-4 transition-colors cursor-pointer border ${
                  isActive
                    ? "bg-white border-[#17a9e5] shadow-md"
                    : "bg-neutral-100/70 border-neutral-200/80 hover:bg-white hover:border-neutral-300"
                }`}
              >
                <span
                  className={`absolute -left-[27px] top-1/2 -translate-y-1/2 h-3 w-3 rounded-full border-2 transition-colors ${
                    isActive
                      ? "bg-[#17a9e5] border-white ring-4 ring-[#17a9e5]/20"
                      : "bg-neutral-300 border-white"
                  }`}
                />
                <p className="font-semibold text-sm md:text-base text-neutral-900">
                  {item.title}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">{item.badge}</p>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="md:col-span-7 relative overflow-hidden rounded-2xl border border-neutral-300 bg-gradient-to-br from-white via-white to-[#17a9e5]/10 p-6 md:p-8 shadow-sm flex flex-col justify-between min-h-[300px] md:h-[300px]"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#17a9e5] via-[#73d6ff] to-transparent" />
          <span className="pointer-events-none select-none absolute bottom-2 right-6 text-7xl md:text-8xl font-black tracking-tighter text-[#17a9e5]/10">
            {current.num}
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 flex flex-col justify-between h-full gap-6"
            >
              <div>
                <h2 className="mt-6 text-xl md:text-2xl font-bold text-neutral-900 mb-1.5">
                  {current.title}
                </h2>
                <p className="text-sm font-medium text-[#17a9e5] mb-4">
                  {current.subtitle}
                </p>
                <p className="text-sm md:text-base leading-relaxed text-neutral-600 max-w-xl">
                  {current.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

export default Highlights;
