import React, { useState } from "react";
import { motion } from "motion/react";
import Logo from "./Logo";

function Navbar() {
  const nav_items = ["Home", "About", "Projects", "Education", "Contact"];
  const [hovered, setHovered] = useState(0);

  return (
    <div
      onMouseLeave={() => setHovered(0)}
      className="z-50 lg:w-210 md:w-150 sm:w-125 w-80 h-10 rounded-4xl bg-neutral-800 text-neutral-100 fixed top-8 p-4 flex flex-row items-center justify-between shadow-[1px_1px_4px_rgb(255,255,255,1)]"
    >
      <div className="pl-4  hidden sm:block">
        <Logo />
      </div>
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="flex flex-row items-center justify-between md:w-fit md:gap-6 lg:gap-8 w-full"
      >
        {nav_items.map((item, idx) => (
          <a
            key={idx}
            href={"#" + item.toLowerCase()}
            onMouseEnter={() => setHovered(idx)}
            className="flex flex-col md:text-base text-sm relative gap-0.5"
          >
            {item}
            {hovered == idx && (
              <motion.div
                layoutId="Highlighter"
                transition={{ duration: 0.3 }}
                className=" h-[2px] bg-[#1abcfe] w-full absolute"
              ></motion.div>
            )}{" "}
          </a>
        ))}
      </motion.div>
    </div>
  );
}

export default Navbar;
