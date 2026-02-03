"use client";

import React, { useCallback, useState } from "react";

import { DisintegrateText } from "./disintegrate-text";

const TEXTS_TO_ANIMATE = ["Frontend", "Backend", "Microinteration", "web apps"];

export function VanishInput() {
  const [index, setIndex] = useState(0);

  const handleComplete = useCallback(() => {
    setIndex((prev) => (prev + 1) % TEXTS_TO_ANIMATE.length);
  }, []);

  const currentText = TEXTS_TO_ANIMATE[index];

  // Set a fixed width to avoid layout shift. "Microinteration" is the longest word.
  // The font is text-2xl (1.5rem = 24px). w-56 (14rem = 224px) should be enough space.
  return (
    <div className="relative inline-block w-56 h-8 align-bottom ml-[6px] mt-[1px]">
      <DisintegrateText
        key={index}
        text={currentText}
        onComplete={handleComplete}
        disintegrationDelay={3000}
      />
    </div>
  );
}
