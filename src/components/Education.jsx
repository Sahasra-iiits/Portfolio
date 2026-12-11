import React from "react";
import { motion } from "motion/react";

function Education() {
  const coursework = [
    "Data Structures & Algorithms",
    "Probability & Statistics",
    "Operating Systems",
    "Computer Architecture",
    "Database Management Systems",
    "Artificial Intelligence",
  ];

  return (
    <div
      id="education"
      className="flex flex-col w-full px-5 md:px-20 xl:px-35 py-12 md:py-16"
    >
      <div className="mb-8 md:mb-10">
        <h1 className="md:text-4xl text-2xl mb-2">
          <b>My Education</b>
        </h1>
        <p className="text-sm md:text-base text-neutral-500">
          Academic background and core computer science foundations.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="border border-neutral-300 bg-white rounded-2xl shadow-sm w-full grid md:grid-cols-2 items-center p-6 md:p-8 gap-8"
      >
        <div className="flex flex-col justify-center gap-5">
          <div className="flex flex-row gap-4 items-center">
            <img
              src="sricity.png"
              alt="IIIT Sri City"
              className="md:h-20 h-16 rounded-xl object-contain"
            />
            <div>
              <h2 className="md:text-xl text-lg font-bold tracking-tight text-neutral-900">
                Indian Institute of Information Technology, Sri City
              </h2>
              <span className="inline-block mt-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#17a9e5]/10 text-[#17a9e5] border border-[#17a9e5]/30">
                Aug 2024 &ndash; Present
              </span>
            </div>
          </div>

          <div className="border-t border-neutral-200/80 pt-4 space-y-1.5">
            <p className="font-semibold text-neutral-900">
              Bachelor of Technology (B.Tech)
            </p>
            <p className="text-neutral-600 text-sm">
              Computer Science and Engineering
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-800 text-neutral-100 text-sm font-semibold">
                GPA: <span className="text-[#73d6ff]">8.8</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center md:border-l md:border-neutral-200/80 md:pl-8">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
            Relevant Coursework
          </h3>
          <div className="flex flex-wrap gap-2">
            {coursework.map((course) => (
              <span
                key={course}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200/80"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Education;
