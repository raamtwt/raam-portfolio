import Image from "next/image";

import { SquareArrowUpRight } from "@/components/icons/shared-icons";

import Socials from "../ui/social";

import raamtwt from "@/assets/images/twtnew.webp";

const AboutMe = () => {
  return (
    <div className="w-full rounded-[12px] bento-outer p-1 font-sans">
      <div className="p-3 bento-inner rounded-[8px]">
        <div className="flex items-center gap-4">
          <Image
            src={raamtwt}
            alt="raam"
            width={64}
            height={64}
            placeholder="blur"
            className="w-16 h-16 corner-squircle rounded-4xl object-cover shadow-custom"
            priority={true}
          />
          <div className="flex flex-col items-start">
            <p className="text-xl font-bold ">raam.</p>
            <a
              href="https://x.com/raamtwt"
              target="_blank"
              className="inline-flex items-center gap-0.5 text-sm text-orange-1 hover:text-orange-1/50 transition-colors duration-50"
            >
              @raamtwt <SquareArrowUpRight className="select-none size-3" />
              &nbsp;.
            </a>
          </div>
        </div>
        <h2 className="text-lg font-semibold mt-2">Design Engineer</h2>
        <p className="text-sm my-1 text-gray-11 leading-relaxed">
          i sit at the intersection of design and engineering. i don't just hand
          off designs - i build them. i craft fluid, interation - heavy
          application with a focus on user delight.
        </p>
        <p className="text-sm my-4 text-gray-11 leading-relaxed">
          from the first pixel in figma to the final database query, i ship
          end-to-end products that feel as good as they look.
        </p>
        <div className="w-full flex flex-1 items-center gap-x-2">
          <span>
            <span className="flex items-center justify-center">
              <span className="absolute size-1 rounded-full bg-orange-1 "></span>
              <span className="relative size-2 rounded-full bg-orange-1 animate-ping delay-5000"></span>
            </span>
          </span>
          <span className="text-sm text-gray-11">Available for new projects</span>
        </div>
        <div className="mt-4">
          <p className="text-sm text-gray-11 mb-2">my socials</p>
          <Socials />
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
