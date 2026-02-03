"use client";

import { useState } from "react";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import { AnimatePresence, motion } from "motion/react";

import { MaxGreen, SlashYellow, XRed } from "@/components/icons/macos-icons";
import { ChevronRight } from "@/components/icons/shared-icons";
import AnimatedCard from "@/components/ui/animated-card";
import ChromeTabs from "@/components/ui/tabs";

import DynamicIsland from "./dynamic-island";
import MiniDock from "./mini-dock";
import StatusBar from "./status-bar";

import idxImg from "@/assets/images/idx.svg";
import macWallpaper from "@/assets/images/mac-os-wallpaper0.webp";
import neuranoteImg from "@/assets/images/neuranote.svg";
import owaspbltImg from "@/assets/images/owasp.svg";
import socketchatImg from "@/assets/images/socketchat.svg";

type Cards = {
  id: number;
  title: string;
  image: StaticImageData;
};

const cards: Cards[] = [
  {
    id: 1,
    title: "Neuranote",
    image: neuranoteImg,
  },
  {
    id: 2,
    title: "Socket Chat",
    image: socketchatImg,
  },
  {
    id: 3,
    title: "OWASP BLT",
    image: owaspbltImg,
  },
  {
    id: 4,
    title: "Design Challenge",
    image: idxImg,
  },
];

const MacOs = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  const [showExpanded, setShowExpanded] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  const selectedCard = selectedId
    ? cards.find((c) => c.id === selectedId)
    : null;

  const handleCardClick = (id: number) => {
    if (selectedId === null) {
      setSelectedId(id);
      setIsAnimatingOut(true);
      setHasAnimated(false);
    }
  };

  const handleClose = () => {
    setShowExpanded(false);
    setHasAnimated(true);
  };

  const onStackAnimationComplete = () => {
    setIsAnimatingOut(false);
    if (selectedId !== null) {
      setShowExpanded(true);
    }
  };
  return (
    <div className="relative w-full h-[500px] max-lg:h-[852px] rounded-[12px] max-lg:rounded-[64px] bg-black max-lg:border-4 max-lg:border-black1 shadow-outer animate-fade-in-browser font-sans transition-all duration-200 ease-out border-4 border-black">
      <Image
        src={macWallpaper}
        alt="macOS Wallpaper"
        fill
        className="-z-10 object-cover object-center rounded-[12px]"
        priority={true}
      />
      {/* Status bar for iphone */}
      {/* <DynamicIsland /> */}

      {/* Status bar for mac*/}
      <StatusBar />

      {/* Current App preview */}
      <div
        className={`relative mx-auto w-[500px] h-[340px] my-5 corner-squircle rounded-3xl bg-white hidden lg:flex lg:flex-col shadow-inner overflow-hidden`}
      >
        <div className="relative flex items-center justify-between p-2 corner-t-squircle rounded-t-[5px] bg-[#F1F3F4] backdrop-filter backdrop-blur-[2px] shadow-[0px_-2px_4px_0px_inset_rgba(0,0,0,0.2)] w-full h-[30px] font-sans">
          <div className="flex items-center gap-x-2">
            <div className="flex items-center justify-center gap-1">
              <span className="relative group size-2 rounded-full border border-[#DF4744] bg-[#FC5753]">
                <XRed className="absolute inset-0 group-hover:opacity-100 opacity-0 w-[7px] h-[7px]" />
              </span>
              <span className="relative group size-2 rounded-full border border-[#DE9F34] bg-[#FDBC40]">
                <SlashYellow className="absolute translate-x-[1.5px] group-hover:opacity-100 opacity-0 w-[4px] h-[7px]" />
              </span>
              <span className="relative group size-2 rounded-full border border-[#27AA35] bg-[#36C84B]">
                <MaxGreen className="absolute inset-0 group-hover:opacity-100 opacity-0 w-[7px] h-[7px]" />
              </span>
            </div>
            <ChromeTabs />
          </div>
          <div className="absolute -bottom-[1px] left-0 right-0 h-[3.5px] bg-white z-0" />
        </div>

        <div className="w-full h-full bg-white flex items-center justify-center">
          <div
            style={{
              position: "absolute",
              left: "1px",
              display: showExpanded ? "none" : "flex",
            }}
            className="flex items-center mask-radial-at-bottom mask-b-from-60% pt-20"
          >
            {[...cards].reverse().map((card, index) => {
              return (
                <motion.button
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  className={`relative w-[500px] h-[260px] rounded-xl shadow-[1px_1px_4px_rgba(91,91,91)] cursor-pointer flex-shrink-0 p-0`}
                  initial={{
                    rotate: -6,
                    x: "0%",
                    y: "0%",
                  }}
                  whileHover={
                    isAnimatingOut || selectedId
                      ? {}
                      : {
                          y: "-10%",
                          transition: { duration: 0.1, ease: "easeInOut" },
                        }
                  }
                  animate={{
                    rotate: isAnimatingOut ? 0 : -6,
                    y: isAnimatingOut ? ["-10%", "0%"] : "0%",
                    x: isAnimatingOut
                      ? ["0%", "-58%", "200%"]
                      : hasAnimated
                        ? ["200%", "0%"]
                        : "0%",
                  }}
                  transition={{
                    rotate: { duration: 0.1, ease: "easeInOut" },
                    x: isAnimatingOut
                      ? {
                          duration: 0.6 + (cards.length - index) * 0.1,
                          ease: "easeInOut",
                        }
                      : {
                          type: "tween",
                          duration: 0.4,
                          ease: [0.77, 0, 0.175, 1],
                          delay: 1.5 + index * 0.1,
                        },
                    y: { duration: 0.3, ease: "easeInOut" },
                  }}
                  onAnimationComplete={() => {
                    if (isAnimatingOut && index === 0) {
                      onStackAnimationComplete();
                    }
                  }}
                  style={{
                    marginLeft: index === 0 ? "0px" : "-400px",
                    zIndex: index,
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="500px"
                    className="object-cover object-center bg-white1/80 border-2 border-white1 corner-squircle rounded-2xl"
                    priority={true}
                  />
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence onExitComplete={() => setSelectedId(null)}>
            {selectedCard && showExpanded && (
              <AnimatedCard
                title={selectedCard.title}
                description={selectedCard.title}
                onClose={handleClose}
                image={selectedCard.image}
              />
            )}
          </AnimatePresence>
        </div>
        <motion.div className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full liquid-shades pl-2 pr-1 py-1 cursor-pointer">
          <div className="flex items-center gap-x-2">
            <Link
              href={`/projects`}
              className="relative inline-flex items-center gap-0.5 text-sm text-black"
            >
              Show All <ChevronRight className="size-4" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Dock for mac */}
      <div className="absolute bottom-1 left-0 right-0 hidden lg:flex">
        <MiniDock />
      </div>

      {/* Dock for iphone */}
      <div className="absolute bottom-3 p-3 rounded-[160px] corner-squircle bg-white/10 border border-white shadow-lg backdrop-filter backdrop-blur-md lg:hidden left-1/2 -translate-x-1/2 whitespace-wrap">
        <div className="flex items-center justify-center gap-10"></div>
      </div>
    </div>
  );
};

export default MacOs;
