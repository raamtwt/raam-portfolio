"use client";

import { useState } from "react";

import Image from "next/image";

import { AnimatePresence, motion } from "motion/react";

import { Apple, Battery, Wifi } from "@/components/icons/macos-icons";
import {
  Backward,
  Forward,
  Play,
  Spotify,
} from "@/components/icons/shared-icons";
import CalendarDate from "@/components/ui/calendar-date";
import DateTime from "@/components/ui/date-time";

import ControlCentreDropdown from "./control-center";

const StatusBar = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="relative rounded-t-[8px] z-20 px-2 hidden lg:flex items-center bg-white/20 h-5">
      <div className="flex-1 flex items-center justify-start gap-2">
        <Apple className="size-4 -mt-0.5" />
        <div className="font-semibold text-[9px] text-white">Chrome</div>
        <div className="text-[9px] text-white">File</div>
        <div className="text-[9px] text-white">Edit</div>
        <div className="text-[9px] text-white">View</div>
        <div className="text-[9px] text-white">Go</div>
        <div className="text-[9px] text-white">Window</div>
        <div className="text-[9px] text-white">Help</div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.button
            layoutId="center-div"
            onClick={() => setIsOpen(false)}
            className="relative flex-1 text-center cursor-pointer mt-2"
          >
            <motion.div
              layoutId="dynamic-island"
              className="bg-black inline-block w-[88px] h-5 corner-b-squircle rounded-b-[12px] shadow-[2px_1px_4px_rgba(0,0,0,0.5),-2px_-1px_4px_rgba(0,0,0,0.5)]"
            />
          </motion.button>
        ) : (
          <motion.button
            layoutId="center-div"
            onClick={() => setIsOpen(true)}
            className="relative flex-1 text-center cursor-pointer mt-10"
          >
            <motion.div
              layoutId="dynamic-island"
              className="bg-black inline-block corner-b-squircle rounded-b-[18px] p-2 shadow-[2px_1px_4px_rgba(0,0,0,0.5),-2px_-1px_4px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <Image
                      src="/images/starboy.webp"
                      alt="starboy"
                      width={40}
                      height={40}
                      className="rounded-[10px] corner-squircle object-cover"
                    />
                    <Spotify className="absolute top-8 -right-1 w-3.5 h-3.5 rounded-full shadow-[1px_1px_4px_rgb(91,91,91)] text-[#1ED760]" />
                  </div>
                  <div className="flex flex-col justify-center text-start leading-tight">
                    <p className="font-semibold text-white text-[11px]">
                      Starboy
                    </p>
                    <p className="text-[9px] text-gray-11">Weeknd</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Backward className="text-white size-3" />
                      <Play className="text-white size-3" />
                      <Forward className="text-white size-3" />
                    </div>
                  </div>
                </div>
                <CalendarDate />
              </div>
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      <div className="flex-1 flex items-center justify-end">
        <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
          <Battery className="size-4" />
          <Wifi className="size-4 text-white" />
          <ControlCentreDropdown />
          <DateTime />
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
