"use client";

import { useState } from "react";

import Image from "next/image";

import * as Popover from "@radix-ui/react-popover";
import { AnimatePresence, motion } from "motion/react";

import {
  Airdrop,
  Battery,
  Bluetooth,
  ControlCentre,
  ScreenMonitoring,
  Sun,
  Wifi,
} from "@/components/icons/macos-icons";
import { Backward, Forward, Play } from "@/components/icons/shared-icons";
import MacOSSlider from "@/components/ui/slider";

const ControlCentreDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [volume, setVolume] = useState([75]);
  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger asChild>
        <button className=" inline-flex" aria-label="Update dimensions">
          <ControlCentre className="size-4" />
        </button>
      </Popover.Trigger>

      <AnimatePresence>
        {isOpen && (
          <Popover.Portal forceMount>
            <Popover.Content
              asChild
              sideOffset={10}
              align="end"
              alignOffset={-50}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-40 z-[9999] font-sans"
              >
                <div className="flex flex-col gap-y-1">
                  {/* First grid slot */}
                  <div className="grid grid-cols-2 gap-x-8">
                    {/* left grid slot */}
                    <div className="grid grid-rows-3 gap-1">
                      <div className="rounded-full flex items-center justify-center gap-2 liquid-shades">
                        <button className="-ml-4 p-1 rounded-full bg-white1">
                          <Wifi className="text-blue-500 size-6" />
                        </button>
                        <span className="text-[10px] font-semibold text-white1">
                          Wi-Fi
                        </span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <button className="bg-white rounded-full p-3 shadow-[1px_1px_1px_inset_rgba(0,0,0,0.2),-1px_-1px_1px_inset_rgba(0,0,0,0.2)] ">
                          <Bluetooth className="text-blue-500 w-4 h-4" />
                        </button>
                        <button className="bg-white rounded-full p-3 shadow-[1px_1px_1px_inset_rgba(0,0,0,0.2),-1px_-1px_1px_inset_rgba(0,0,0,0.2)]">
                          <Airdrop className="text-blue-500 w-4 h-4" />
                        </button>
                      </div>
                      <div className="rounded-full flex items-center justify-center gap-2 liquid-shades">
                        <button className="-ml-4 p-1 rounded-full bg-white/20">
                          <Sun className="w-4 h-4 text-white" />
                        </button>
                        <span className="text-[10px] font-semibold text-white1">
                          Focus
                        </span>
                      </div>
                    </div>
                    {/* right grid slot */}
                    <div className="grid grid-rows-3 gap-1">
                      <div className="row-span-2">
                        <div className="rounded-4xl p-2 corner-squircle liquid-shades">
                          <div className="flex flex-col">
                            <Image
                              src="/images/starboy.webp"
                              alt="starboy"
                              width={32}
                              height={32}
                              className="rounded-[12px] corner-squircle object-cover shadow-md"
                            />
                            <p className="font-semibold text-white text-[9px]">
                              Starboy
                            </p>
                            <p className="text-[8px] text-gray4">Weeknd</p>
                          </div>
                          <div className="flex items-center gap-x-2 px-1">
                            <Backward className="text-white1 w-3 h-3" />
                            <Play className="text-white1 w-5 h-5" />
                            <Forward className="text-white1 w-3 h-3" />
                          </div>
                        </div>
                      </div>
                      <div className="row-span-1">
                        <div className="flex items-center justify-center gap-2">
                          <button className="liquid-shades  rounded-full p-3">
                            <Battery className="text-white w-4 h-4" />
                          </button>
                          <button className="liquid-shades  rounded-full p-3">
                            <ScreenMonitoring className="text-white w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[18px] w-[190px] p-2 pb-3 liquid-shades ">
                    <div className="flex flex-col">
                      <p className="text-[10px] text-white1 mb-1">Display</p>
                      <MacOSSlider value={volume} onValueChange={setVolume} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Popover.Content>
          </Popover.Portal>
        )}
      </AnimatePresence>
    </Popover.Root>
  );
};

export default ControlCentreDropdown;
