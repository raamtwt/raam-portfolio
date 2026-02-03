"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import { useBreakpoint } from "@/lib/hooks/use-breakpoint";

import PhotosTab from "./photos-tab";

import photos from "@/assets/images/Photos.webp";
import photo1 from "@/assets/images/place1.webp";

export default function PhotosCard() {
  const isMobile = useBreakpoint(1024);
  const [isPhotosActive, setIsPhotosActive] = useState(false);

  useEffect(() => {
    // If we are on a large screen, it ensure the click-state is turned off.
    if (!isMobile) {
      setIsPhotosActive(false);
    }
  }, [isMobile]);

  return (
    <div
      onClick={isMobile ? () => setIsPhotosActive(!isPhotosActive) : undefined}
      className="relative w-full h-[260px] rounded-[12px] max-sm:mb-5 group cursor-pointer overflow-hidden p-1 shadow-[0_8px_32px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.6),0_2px_8px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-1px_2px_rgba(0,0,0,0.5)]"
    >
      <Image
        src={photo1}
        alt="place"
        fill
        placeholder="blur"
        className="-z-10 object-cover object-center rounded-[12px]"
      />
      <div className="h-full p-3 rounded-[8px]">
        <div className="flex items-center justify-end">
          <Image
            src={photos}
            alt="photos"
            width={50}
            height={50}
            placeholder="blur"
          />
        </div>
        <div
          className={`absolute bottom-4.5 left-0 right-0 flex items-center justify-center transition-all duration-300 ease-in-out lg:group-hover:opacity-100 lg:group-hover:translate-y-0 ${
            isPhotosActive
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-14"
          }`}
        >
          <PhotosTab />
        </div>{" "}
      </div>
    </div>
  );
}
