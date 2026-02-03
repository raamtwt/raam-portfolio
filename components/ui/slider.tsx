"use client";
import * as Slider from "@radix-ui/react-slider";

import { Sun } from "@/components/icons/macos-icons";

interface MacOSSliderProps {
  value: number[];
  onValueChange: (value: number[]) => void;
}

const MacOSSlider = ({ value, onValueChange }: MacOSSliderProps) => {
  return (
    <Slider.Root
      className="relative flex items-center select-none touch-none w-full h-1.5 group"
      defaultValue={[50]}
      max={100}
      step={1}
      value={value}
      onValueChange={onValueChange}
    >
      <div className="pointer-events-none mr-2">
        <Sun className="w-3 h-3 text-white" />
      </div>
      <Slider.Track className="bg-white/20 relative grow rounded-full h-full overflow-hidden backdrop-blur-sm">
        <Slider.Range className="absolute bg-white h-full rounded-l-full" />
      </Slider.Track>
      <div className="pointer-events-none ml-2">
        <Sun className="w-3 h-3 text-white" />
      </div>
      <Slider.Thumb
        className="block w-0 h-0 bg-transparent shadow-none outline-none focus:outline-none"
        aria-label="Volume"
      />
    </Slider.Root>
  );
};

export default MacOSSlider;
