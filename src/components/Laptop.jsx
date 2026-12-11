import React, { useEffect, useRef, useState } from "react";
import image from "../assets/image.png";
import about from "../assets/about.png";
import { motion, useTransform } from "motion/react";

function Laptop({ scrollYProgress, aboutTargetRef }) {
  const originRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [delta, setDelta] = useState({ x: 0, y: 500, scale: 2 });

  useEffect(() => {
    const measure = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (!desktop || !originRef.current || !aboutTargetRef?.current) return;

      const o = originRef.current.getBoundingClientRect();
      const t = aboutTargetRef.current.getBoundingClientRect();
      if (o.width === 0 || t.width === 0) return;

      const dx = t.left + t.width / 2 - (o.left + o.width / 2);
      const dy = t.top + t.height / 2 - (o.top + o.height / 2);
      const targetScale = Math.max(t.width / o.width, 1);

      setDelta({ x: dx, y: dy, scale: targetScale });
    };

    measure();
    const timer = setTimeout(measure, 150);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
    };
  }, [aboutTargetRef]);

  const y = useTransform(scrollYProgress, [0, 1], [0, delta.y], {
    clamp: true,
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, delta.x], {
    clamp: true,
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, delta.scale], {
    clamp: true,
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 2], {
    clamp: true,
  });

  return (
    <div className="flex flex-col items-center justify-center md:mt-40 relative z-30">
      <div className="bg-neutral-900 rounded-2xl -rotate-z-2 border-3 border-neutral-700 lg:h-47 h-42 lg:w-70 w-60 flex flex-col items-center justify-between gap-1 relative z-30">
        <div className="bg-neutral-100 h-1 w-1 rounded-2xl mt-1"></div>
        <div
          ref={originRef}
          className="lg:h-40 h-35 flex items-center justify-center relative z-40"
        >
          <motion.img
            style={isDesktop ? { x, y, scale, rotate } : undefined}
            src={about}
            alt="Sahasra Gubba"
            className="lg:h-40 h-35 relative z-40 origin-center"
          />
        </div>
        <div className="text-neutral-100 text-[5px]">
          <b> MacBook Air</b>
        </div>
      </div>
      <div className="h-2 w-50 -rotate-z-2 bg-neutral-900 relative bottom-1 hidden md:block"></div>
      <div className="bg-[#e0e0e1] rounded-2xl relative bottom-15 left-3 lg:h-60 md:h-55 md:w-60 lg:w-70  flex-col gap-4 justify-center items-center gap-1 rotate-x-60 -rotate-z-5 hidden md:flex">
        <img
          src={image}
          className="rounded lg:h-30 md:h-25 lg:w-60 md:w-50"
        ></img>
        <div className="border-neutral-400 h-20 w-20 border-1"></div>
      </div>
    </div>
  );
}

export default Laptop;
