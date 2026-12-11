import React from "react";
import { motion } from "motion/react";

function Footer() {
  return (
    <div className="w-full h-[7vh] bg-neutral-800 flex flex-row items-center justify-between py-4 px-5 md:px-20 xl:px-35">
      <div className="text-neutral-100 md:text-sm text-xs flex gap-1">
        <p>Developed by</p>
        <motion.p
          whileHover={{ rotate: -3 }}
          className="hover:bg-[#17a9e5] hover:text-black hover:px-1 hover:rounded hover:cursor-pointer"
        >
          Sahasra Gubba
        </motion.p>
      </div>
      <div className="text-neutral-100 flex flex-row gap-4">
        <a
          className="md:text-sm text-xs hover:text-[#73d6ff] transition-colors"
          href="https://github.com/Sahasra-iiits"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          className="md:text-sm text-xs hover:text-[#73d6ff] transition-colors"
          href="https://www.linkedin.com/in/sahasra-gubba-167440323/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

export default Footer;
