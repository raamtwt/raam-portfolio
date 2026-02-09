"use client";

import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import * as Slider from "@radix-ui/react-slider";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";

import {
  Backward,
  CheckFill,
  Forward,
  Pause,
  Play,
  Radio,
  Spotify,
} from "@/components/icons/shared-icons";

import spotifyImg from "@/assets/images/spotify.webp";

interface SpotifyData {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumArt: string;
  url: string;
  previewUrl: string | null;
}

export default function SpotifyPlayer() {
  const [data, setData] = useState<SpotifyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  //Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("api/spotify", { cache: "no-store" });
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }
        const json = await res.json();
        if (!json.title || !json.albumArt) {
          throw new Error("Incomplete data received from API");
        }
        setData(json);
      } catch (error) {
        setError(`Can't reach Spotify. Try again?`);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 3600000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isAudioPlaying) {
      setIsExpanded(false);
    }
  }, [isAudioPlaying]);

  //Audio logic
  useEffect(() => {
    if (data?.previewUrl) {
      audioRef.current = new Audio(data.previewUrl);
      audioRef.current.volume = 0.5;

      const updateTime = () =>
        setCurrentTime(audioRef.current?.currentTime || 0);
      const handleEnded = () => setIsAudioPlaying(false);

      audioRef.current.addEventListener("timeupdate", updateTime);
      audioRef.current.addEventListener("ended", handleEnded);

      return () => {
        if (audioRef.current) {
          audioRef.current?.pause();
          audioRef.current.removeEventListener("timeupdate", updateTime);
          audioRef.current.removeEventListener("ended", handleEnded);
        }
      };
    }
  }, [data?.previewUrl]);

  const togglePlay = () => {
    if (!audioRef.current || !data?.previewUrl) return;

    if (isAudioPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsAudioPlaying(!isAudioPlaying);
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <LayoutGroup>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            layoutId="spotify-player"
            className="relative group w-full h-[260px] rounded-[12px] max-sm:mb-5 overflow-hidden bento-outer p-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="p-3 h-full bento-inner rounded-[8px] flex flex-col items-center justify-center">
              <motion.div layoutId="spotify-logo">
                <Image
                  src={spotifyImg}
                  alt="spotify"
                  aria-hidden="true"
                  width={80}
                  height={80}
                  placeholder="blur"
                />
              </motion.div>
              <p className="mt-4 text-lg font-semibold inline-flex items-center gap-1">
                Catch up on
                <span className="text-[#1ED760]">Spotify</span>
              </p>
            </div>
          </motion.div>
        ) : error || !data ? (
          <motion.div
            key="error"
            layoutId="spotify-player"
            className="relative group w-full h-[260px] rounded-[12px] max-sm:mb-5 overflow-hidden bento-outer p-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="p-3 h-full bento-inner rounded-[8px] flex flex-col items-center justify-center">
              <motion.div layoutId="spotify-logo">
                <Image
                  src={spotifyImg}
                  alt="spotify"
                  aria-hidden="true"
                  width={80}
                  height={80}
                  placeholder="blur"
                />
              </motion.div>
              <p className="mt-4 text-lg font-semibold text-gray-11">{error}</p>
            </div>
          </motion.div>
        ) : data ? (
          isExpanded ? (
            <motion.div
              key="player"
              layoutId="spotify-player"
              className="relative group w-full h-[260px] rounded-[12px] max-sm:mb-5 p-4 content-shadow overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 rounded-[12px] overflow-hidden border-2 border-white bg-white/50 shadow-[1px_1px_4px_rgba(0,0,0,0.2),-1px_-1px_4px_rgba(0,0,0,0.2)] hover:shadow-[2px_2px_8px_1px_rgba(0,0,0,0.2),-2px_-2px_8px_1px_rgba(0,0,0,0.2)]"
                layoutId="spotify-image"
              >
                <Image
                  src={data.albumArt}
                  alt={data.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                  priority
                />
                <div className="absolute inset-0 bg-black/50" />
              </motion.div>
              <div className="absolute top-4 left-4">
                <div className="flex items-center justify-center gap-x-2">
                  <Spotify className="w-3 h-3 text-white" />
                  <span className="text-white text-xs">Phone speaker</span>
                </div>
              </div>
              <motion.div
                layoutId="spotify-title"
                className="absolute top-10 left-4"
              >
                <a
                  href={data.url}
                  target="_blank"
                  className="font-bold text-xl truncate text-white"
                >
                  {data.title}
                </a>
                <p className="text-gray-8 text-sm truncate">{data.artist}</p>
              </motion.div>
              <div className="absolute bottom-4.5 inset-x-0 w-full">
                <div className="relative flex flex-col px-4 items-center justify-center">
                  <Slider.Root
                    className="relative flex items-center select-none touch-none w-full h-3 cursor-pointer group/slider"
                    value={[currentTime]}
                    max={duration}
                    step={0.1}
                    onValueChange={handleSeek}
                  >
                    <Slider.Track className="relative bg-white/20 border border-white/30 backdrop-filter backdrop-blur-[2px] shadow rounded-full grow overflow-hidden h-2">
                      <Slider.Range className="absolute h-full bg-red-200 group-hover/slider:bg-red-300 transition-colors" />
                    </Slider.Track>
                    <Slider.Thumb className="block size-3.5 rounded-full bg-red-300 shadow hover:scale-125 focus:outline-none focus:ring-2 focus:ring-white/70 transition-transform" />
                  </Slider.Root>
                  <div className="mt-1 w-full flex items-center justify-between">
                    <span className="text-[10px] text-gray-8 w-8 tabular-nums">
                      {formatTime(currentTime)}
                    </span>
                    <span className="text-[10px] text-gray-8 w-8 text-right tabular-nums">
                      {formatTime(duration)}
                    </span>
                  </div>
                  <div className="relative z-10 text-center mt-3 py-1 px-2 rounded-full inline-flex items-center gap-8 liquid-shades-dynamic text-white">
                    <CheckFill className="size-6" />
                    <Backward className="size-6" />
                    <button
                      onClick={() => {
                        togglePlay();
                        setIsExpanded(false);
                      }}
                    >
                      {isAudioPlaying ? (
                        <Pause className="size-6" />
                      ) : (
                        <Play className="size-6" />
                      )}
                    </button>
                    <Forward className="size-6" />
                    <Radio className="size-6" />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed"
              layoutId="spotify-player"
              className="relative group w-full h-[260px] rounded-[12px] max-sm:mb-5 overflow-hidden bento-outer p-1"
              /* initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }} */
            >
              <div className="p-3 h-full bento-inner rounded-[8px]">
                <div className="flex items-start justify-between">
                  <motion.div
                    className="relative rounded-4xl overflow-hidden w-32 h-32 corner-squircle border-2 border-white bg-white/50 shadow-[1px_1px_4px_rgba(0,0,0,0.2),-1px_-1px_4px_rgba(0,0,0,0.2)] hover:shadow-[2px_2px_8px_1px_rgba(0,0,0,0.2),-2px_-2px_8px_1px_rgba(0,0,0,0.2)]"
                    layoutId="spotify-image"
                  >
                    <Image
                      src={data.albumArt}
                      alt={data.title}
                      fill
                      className="object-cover"
                      sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                      priority
                    />
                  </motion.div>
                  <motion.div layoutId="spotify-logo">
                    <Image
                      src={spotifyImg}
                      alt="spotify"
                      aria-hidden="true"
                      width={60}
                      height={60}
                      placeholder="blur"
                      className="-mt-[5px] -mr-[5px]"
                    />
                  </motion.div>
                </div>
                <motion.div
                  className="flex items-start justify-between mt-3"
                  layoutId="spotify-title"
                >
                  <div className="flex flex-col leading-4.5 max-w-[386px]">
                    <a
                      href={data.url}
                      target="_blank"
                      className="font-bold text-[16px] truncate"
                    >
                      {data.title}
                    </a>
                    <p className="text-gray-11 text-[12px] truncate">
                      {data.artist}
                    </p>
                  </div>
                </motion.div>
                <div className="relative z-10 text-center mt-4">
                  {data.previewUrl ? (
                    <div className="py-1 px-2 rounded-full inline-flex items-center gap-8 liquid-shades-dynamic">
                      <CheckFill className="text-gray-11 size-6" />
                      <Backward className="text-gray-11 size-6" />
                      <button
                        onClick={() => {
                          togglePlay();
                          setIsExpanded(true);
                        }}
                      >
                        <Play className="text-gray-11 size-6" />
                      </button>
                      <Forward className="text-gray-11 size-6" />
                      <Radio className="text-gray-11 size-6" />
                    </div>
                  ) : (
                    <div className="text-center py-[5px] rounded-full border mt-2 liquid-shades-dynamic text-gray-11">
                      Preview Unavailable
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )
        ) : null}
      </AnimatePresence>
    </LayoutGroup>
  );
}
