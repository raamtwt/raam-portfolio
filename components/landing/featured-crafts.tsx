"use client";

import React, { useEffect, useRef, useState } from "react";

import Link from "next/link";

import { AnimatePresence, motion } from "motion/react";

import { ChevronRight, Pause, Play } from "@/components/icons/shared-icons";

import { Featured, featured } from "@/lib/featured";

const VideoPlayer = ({ feat }: { feat: Featured }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  //const [isLooping, setIsLooping] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      const handleLoadedData = () => {
        setIsLoaded(true);
      };

      if (video.readyState >= 2) {
        handleLoadedData();
      } else {
        video.addEventListener("loadeddata", handleLoadedData);
      }

      return () => {
        video.removeEventListener("loadeddata", handleLoadedData);
      };
    }
  }, []);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  /*  const toggleLoop = () => {
    const video = videoRef.current;
    if (!video) return;
    video.loop = !video.loop;
    setIsLooping(video.loop);
  }; */

  return (
    <button
      onClick={togglePlayPause}
      aria-label={`${isPlaying ? "Play video" : "Pause video"}`}
      className="relative w-full group overflow-hidden rounded-[8px] shadow-custom"
      style={{ aspectRatio: feat.aspect }}
    >
      <motion.img
        src={feat.thumbUrl}
        alt={feat.title}
        initial={false}
        animate={{
          opacity: isLoaded ? 0 : 1,
          filter: isLoaded ? "blur(0px)" : "blur(8px)",
          scale: isLoaded ? 1 : 1.1,
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="absolute inset-0 w-full h-full z-20 object-cover pointer-events-none rounded-[8px]"
      />
      <video
        ref={videoRef}
        src={feat.videoUrl}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        playsInline
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover bg-background rounded-[8px]"
      />
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 focus-visible:opacity-100 group-hover:opacity-100 z-10 flex items-center justify-center liquid-shades rounded-full size-12 transition-transform ${!isPlaying ? "opacity-100" : "opacity-0"}`}
      >
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key="pause"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
              className="flex items-center justify-center"
            >
              <Pause className="size-8 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="play"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
              className="flex items-center justify-center"
            >
              <Play className="size-8 text-white ml-[3px]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* <div className="absolute bottom-2.5 right-2.5 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={toggleLoop}
          className="text-black liquid-shades rounded-full p-1.5 transition-transform hover:scale-110"
        >
          <Repeat
            className={`w-4 h-4 ${isLooping ? "text-blue-400" : "text-black"}`}
          />
        </button>
      </div> */}
    </button>
  );
};

const FeaturedCrafts = () => {
  return (
    <div className="w-full rounded-[12px] bento-outer p-1 font-sans">
      <div className="p-3 bento-inner rounded-[8px]">
        <div className="flex flex-wrap items-center justify-between mb-4">
          <Link href="/craft">
            <h2 className="text-xl text-start font-bold cursor-pointer">
              Crafts
            </h2>
          </Link>
          <p className="px-2 py-0.5 rounded-md bg-orange-1/10 text-orange-1 font-semibold text-[11px] tracking-wide shadow-custom">
            FEATURED
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 space-y-2">
          {featured.map((feat) => (
            <div key={feat.title} className="w-full p-1">
              <VideoPlayer feat={feat} />
              <div className="mt-2 flex flex-col gap-0.5">
                <Link
                  href={`${feat.link}`}
                  className="inline-flex items-center gap-0.5"
                >
                  <h2 className="font-semibold text-lg">{feat.title}</h2>
                  <ChevronRight className="select-none size-4.5" />
                </Link>
                <p className="text-sm text-gray-11 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedCrafts;
