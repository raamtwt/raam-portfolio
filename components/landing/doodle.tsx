"use client";

import { useRef } from "react";

import Image from "next/image";

import { motion } from "motion/react";

import doodleImg from "@/assets/images/doodle.svg";
import figmaImg from "@/assets/images/figma.webp";

const DoodleWidget = () => {
  const constraintsRef = useRef<HTMLDivElement>(null);
  return (
    <div className="relative w-full h-[300px] cursor-grab active:cursor-grabbing overflow-hidden rounded-[12px] bento-outer">
      <div className="h-full">
        <div
          ref={constraintsRef}
          className="w-full h-full overflow-hidden relative"
        >
          <motion.div
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.1}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            className="absolute w-[2400px] h-[2700px]"
            style={{
              backgroundImage: `url(${doodleImg.src})`,
              backgroundRepeat: "repeat",
              backgroundSize: "600px 900px",
              top: "50%",
              left: "50%",
              translateX: "-50%",
              translateY: "-50%",
            }}
          />
        </div>

        <div className="absolute pointer-events-none top-[11px] right-[11px] z-100">
          <Image
            src={figmaImg}
            alt="photos"
            aria-hidden="true"
            placeholder="blur"
            width={60}
            height={60}
          />
        </div>
        <p className="absolute pointer-events-none bottom-4 left-4 inline-flex items-center text-base font-medium">
          Drag to pan the doodle
        </p>
      </div>
    </div>
  );
};

export default DoodleWidget;
