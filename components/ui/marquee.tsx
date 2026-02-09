import React from "react";

interface MarqueeProps {
  items: string[];
  speed: number;
}

const InfiniteMarquee = ({
  items = ["CSS", "Next.js", "React", "Javascript", "Typescript"],
  speed = 10,
}: MarqueeProps) => {
  return (
    <div
      className="container-style relative w-full flex group overflow-hidden"
      style={
        { "--speed": speed, "--count": items.length } as React.CSSProperties
      }
    >
      <ul className="flex relative w-full h-12 list-none gap-4">
        {items.map((item, index) => {
          return (
            <li
              key={index}
              className="marquee-item absolute flex items-center justify-center px-2 py-1 border border-gray5 rounded-md shadow-xl text-xl font-semibold"
              style={{ "--index": index } as React.CSSProperties}
            >
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default InfiniteMarquee;
