"use client";

import { useRef } from "react";

import Image from "next/image";

import { motion } from "motion/react";

import doodleImg from "@/assets/images/doodle.svg";
import figmaImg from "@/assets/images/figma.webp";

const DoodleWidget = () => {
  const constraintsRef = useRef<HTMLDivElement>(null);
  return (
    <div className="relative w-full h-[300px] cursor-grab active:cursor-grabbing overflow-hidden rounded-[12px] bento-outer p-1 shadow-2xl">
      <div className="p-3 rounded-[8px] h-full bg-gradient-to-b from-neutral-100 to-neutral-50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.1),inset_0_-1px_2px_rgba(255,255,255,1)] dark:from-neutral-800 dark:to-neutral-900 dark:shadow-[inset_0_2px_4px_rgba(0,0,0,0.8),inset_0_-1px_2px_rgba(255,255,255,0.05)]">
        <div ref={constraintsRef} className="w-full h-full overflow-hidden relative">
          <motion.div
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.1}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            className="absolute w-[2400px] h-[2700px]"
            style={{
              backgroundImage: `url(${doodleImg.src})`,
              backgroundRepeat: 'repeat',
              backgroundSize: '600px 900px',
              top: '50%',
              left: '50%',
              translateX: '-50%',
              translateY: '-50%',
            }}
          />
        </div>

        <div className="absolute pointer-events-none top-[11px] right-[11px] z-100">
          <Image
            src={figmaImg}
            alt="photos"
            placeholder="blur"
            width={60}
            height={60}
          />
        </div>
        <p className="absolute pointer-events-none bottom-4 inline-flex items-center text-base font-medium">
          Drag to pan the doodle
        </p>
      </div>
    </div>
  );
};

export default DoodleWidget;
