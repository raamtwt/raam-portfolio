"use client";

import Image, { StaticImageData } from "next/image";

import { Variants, motion } from "framer-motion";

import { SquareArrowUpRight, SwatchView } from "@/components/icons/shared-icons";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.26,
      staggerDirection: -1,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.26,
      staggerDirection: 1,
    },
  },
};

const textVariants: Variants = {
  hidden: { y: "900%" },
  show: {
    y: ["900%", "-32%", "0%"],
  },
  exit: {
    y: ["0%", "-32%", "900%"],
  },
};

const itemVariants: Variants = {
  hidden: { y: "150%" },
  show: {
    y: ["150%", "-6%", "0%"],
  },
  exit: {
    y: ["0%", "-4%", "150%"],
  },
};

const cardsIconVariants: Variants = {
  hidden: { y: "320%" },
  show: {
    y: ["320%", "-40%", "0%"],
  },
  exit: {
    y: ["0%", "-40%", "320%"],
  },
};

const arrowIconVariants: Variants = {
  hidden: { y: "520%" },
  show: {
    y: ["520%", "-40%", "0%"],
  },
  exit: {
    y: ["0%", "-40%", "520%"],
  },
};

type AnimatedCardProps = {
  title: string;
  description: string;
  onClose?: () => void;
  image: StaticImageData;
};

const AnimatedCard = ({
  title,
  description,
  onClose,
  image,
}: AnimatedCardProps) => {
  return (
    <motion.div
      layout
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <div className="absolute left-0 right-0 bottom-0 top-[30px] flex flex-col items-center corner-squircle rounded-3xl z-100">
        {onClose && (
          <motion.button
            layout
            variants={cardsIconVariants}
            onClick={onClose}
            className="absolute bottom-8 right-4 rounded-full liquid-shades p-2 flex items-center justify-center z-10"
            whileHover={{ scale: 1.1 }}
          >
            <SwatchView className="size-4" />
          </motion.button>
        )}
        <motion.button
          layout
          variants={arrowIconVariants}
          onClick={onClose}
          className="absolute bottom-22 right-4 rounded-full liquid-shades p-2 flex items-center justify-center z-10"
          whileHover={{ scale: 1.1 }}
        >
          <SquareArrowUpRight className="size-4" />
        </motion.button>
        <motion.h3
          layout
          variants={textVariants}
          className={`text-4xl font-bold my-8 font-sans text-black1`}
        >
          {title}
        </motion.h3>
        <motion.div
          layout
          variants={itemVariants}
          className="relative w-15/16 aspect-[476/236] corner-t-squircle rounded-t-2xl shadow-[0_2px_12px_rgb(91,91,91)]"
        >
          <Image
            src={image}
            alt={title}
            area-hidden="true"
            fill
            sizes="90vw"
            className="object-contain object-center corner-t-squircle rounded-t-2xl"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AnimatedCard;
