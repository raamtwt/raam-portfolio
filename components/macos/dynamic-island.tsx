"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { AnimatePresence, motion } from "framer-motion";

import {
  Battery,
  Cellular,
  RightIcon,
  Wifi,
} from "@/components/icons/macos-icons";
import {
  Audio,
  Backward,
  Forward,
  Heart,
  Play,
} from "@/components/icons/shared-icons";
import ShortDate from "@/components/ui/short-date";

const SpotifyActive = () => (
  <div className="flex items-center justify-between w-full px-3">
    <motion.div
      initial={{ x: 10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -10, opacity: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Image
        src="/images/starboy.webp"
        alt="album art"
        width={24}
        height={24}
        className="rounded flex-shrink-0"
      />
    </motion.div>
    <motion.div
      initial={{ x: -10, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 10, opacity: 0 }}
      transition={{ delay: 0.3 }}
    >
      <Audio className="w-4 h-4" />
    </motion.div>
  </div>
);

const SpotifyExpanded = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
    transition={{ delay: 0.1, ease: "easeInOut" }}
    className="flex flex-col gap-y-[9px] px-2 pt-8 pb-3 text-white1"
  >
    <div className="flex items-center justify-between px-4 gap-4">
      <motion.div>
        <Image
          src="/images/starboy.webp"
          alt="album art"
          width={53}
          height={53}
          className="rounded-[8px] object-contain"
        />
      </motion.div>

      <div className=" flex-1 flex items-center justify-between px-2 gap-[21px]">
        <div className="leading-4">
          <h2 className="font-semibold text-[16px]">Starboy</h2>
          <p className="text-sm text-gray-11">The Weeknd</p>
        </div>
        <motion.div>
          <Audio className="w-[26px] h-[18px]" />
        </motion.div>
      </div>
    </div>
    <div className="w-[351px] h-[18px] flex items-center gap-[9px] px-4 mx-auto">
      <div className="text-[12px] text-gray-11">1:45</div>
      <div className="relative w-full h-[6.5px] p-1 bg-gray-11 rounded-full">
        <div className="absolute inset-0 w-1/4 h-full p-1 bg-white1 rounded-full"></div>
      </div>
      <div className="text-[12px] text-gray-11">3:50</div>
    </div>
    <div className="flex items-center justify-center w-[351px] h-[44px] px-8 gap-x-8 text-white1">
      <Heart className="w-[24px] h-[24px]" />
      <div className="flex items-center gap-x-9">
        <Backward className="w-7 h-7" />
        <Play className="w-10 h-10" />
        <Forward className="w-7 h-7" />
      </div>
      <RightIcon className="w-[24px] h-[24px]" />
    </div>
  </motion.div>
);

const dynamicItems = [
  {
    id: "spotify",
    activeContent: <SpotifyActive />,
    expandedContent: <SpotifyExpanded />,
    expandedClassName:
      "w-[367px] h-[177px] rounded-[64px] corner-squircle cursor-pointer",
  },
];

const DynamicIsland = () => {
  const [islandState, setIslandState] = useState<
    "pill" | "active" | "expanded"
  >("pill");
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  useEffect(() => {
    const cycleItems = () => {
      setIslandState("active");
      setCurrentItemIndex((prev) => (prev + 1) % dynamicItems.length);

      const activeTimeout = setTimeout(() => {
        setIslandState((current) => (current === "active" ? "pill" : current));
      }, 2000);

      return () => clearTimeout(activeTimeout);
    };

    const interval = setInterval(cycleItems, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleIslandClick = () => {
    if (islandState === "active") {
      setIslandState("expanded");
    } else if (islandState === "expanded") {
      setIslandState("active");
      setTimeout(() => {
        setIslandState((current) => (current === "active" ? "pill" : current));
      }, 500);
    }
  };

  let islandClassName = "w-[108px] h-[31.8px] rounded-[60px]";
  let content = null;

  if (islandState === "active") {
    islandClassName = "w-[190px] h-[38px] rounded-[22px] cursor-pointer";
    content = dynamicItems[currentItemIndex].activeContent;
  } else if (islandState === "expanded") {
    islandClassName = dynamicItems[currentItemIndex].expandedClassName;
    content = dynamicItems[currentItemIndex].expandedContent;
  }

  return (
    <div className="relative px-7 py-4 flex items-center justify-between lg:hidden">
      <div className="flex-1 flex justify-start mt-1 px-4">
        <ShortDate />
      </div>

      <div className="absolute top-4 left-1/2 -translate-x-1/2">
        <motion.div
          layoutId="pill-one"
          initial={{ scale: 0.98 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 200, damping: 30 }}
          key={
            islandState === "pill"
              ? "pill"
              : `${islandState}-${currentItemIndex}`
          }
          className={`bg-black shadow-[2px_1px_4px_rgba(0,0,0,0.5),-2px_-1px_4px_rgba(0,0,0,0.5)] flex items-center justify-center ${islandClassName}`}
          onClick={handleIslandClick}
        >
          <AnimatePresence>{content}</AnimatePresence>
        </motion.div>
      </div>

      <div className="flex-1 flex justify-end mt-1">
        <div className="flex items-center justify-center gap-1.5">
          <Cellular className="text-white1 w-5 h-5" />
          {/* <Wifi className="text-white1 w-5 h-5" /> */}
          <Battery className="text-white1 w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default DynamicIsland;
