"use client";

import React, { useCallback, useRef, useState } from "react";

import Image, { StaticImageData } from "next/image";

import {
  AnimatePresence,
  MotionValue,
  easeOut,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import chromeImg from "@/assets/images/chrome.webp";
import cursorImg from "@/assets/images/cursor.webp";
import finderImg from "@/assets/images/finder.webp";
import firefoxImg from "@/assets/images/firefox.webp";
import framerImg from "@/assets/images/framer.webp";
import terminalImg from "@/assets/images/terminal.webp";

type MiniDock = {
  name: string;
  icon: StaticImageData;
};
const mini: MiniDock[] = [
  {
    name: "Finder",
    icon: finderImg,
  },
  {
    name: "Terminal",
    icon: terminalImg,
  },
  {
    name: "Cursor",
    icon: cursorImg,
  },
  /* {
    name: "4",
    icon: "/images/figma.webp",
  }, */
  {
    name: "Framer",
    icon: framerImg,
  },
  {
    name: "Chrome",
    icon: chromeImg,
  },
  {
    name: "Firefox",
    icon: firefoxImg,
  },
];

/* export const MiniDock = () => {
  return (
    <div className="mx-auto flex items-end gap-1 corner-squircle rounded-3xl bg-white/10 border border-white/20 shadow-lg backdrop-filter backdrop-blur-md p-1 h-10">
      {mini.map((i) => (
        <Image key={i.id} src={i.icon} alt={i.icon} width={32} height={32} />
      ))}
    </div>
  );
}; */

export default function MiniDock() {
  return <MiniDockWrapper />;
}

const MiniDockWrapper = () => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="mx-auto flex items-end gap-1 corner-squircle rounded-3xl liquid-shades px-2 pb-1 h-10"
    >
      {mini.map((item) => (
        <AppIcon
          mouseX={mouseX}
          key={item.name}
          icon={item.icon}
          name={item.name}
        />
      ))}
    </div>
  );
};

const AppIcon = ({
  mouseX,
  icon,
  name,
}: {
  mouseX: MotionValue;
  icon: StaticImageData;
  name: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });
  const widthSync = useTransform(distance, [-100, 0, 100], [32, 52, 32]);
  const width = useSpring(widthSync, {
    damping: 15,
    mass: 0.1,
    stiffness: 200,
  });
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!hovered) {
        setHovered(true);
      }
    },
    [hovered]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setHovered(false);
    },
    []
  );
  return (
    <div className="relative">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 2,
            }}
            transition={{
              duration: 0.2,
              ease: easeOut,
            }}
            className="absolute -top-5 left-1/2 -translate-x-1/2 px-1 py-0.5 text-white1 text-[10px] whitespace-nowrap rounded-4xl corner-squircle z-[9999] liquid-shades font-sans"
          >
            {name}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        ref={ref}
        style={{ width }}
        onMouseEnter={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-square w-8"
      >
        <Image src={icon} alt={name} fill />
      </motion.div>
    </div>
  );
};
