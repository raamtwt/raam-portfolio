"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import React from "react";

import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  AnimatePresence,
  MotionValue,
  motion,
  useAnimation,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { Craft, Home, Projects } from "@/components/icons/dock-icons";
import AnimatedThemeIcon from "@/components/icons/toggle-theme";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => {
      setMatches(media.matches);
    };
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
}

export const Dock = () => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    const isScrollingUp = latest < previous;
    const isScrollingDown = latest > previous;
    const isAtTop = latest < 150;

    if (isAtTop) {
      setVisible(true);
    } else if (isScrollingDown) {
      setVisible(false);
    } else if (isScrollingUp) {
      setVisible(true);
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: 100, opacity: 100 },
        }}
        initial="visible"
        animate={visible ? "visible" : "hidden"}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed bottom-1 inset-x-0 mx-auto w-fit z-50 pointer-events-auto"
      >
        <AppLeDock />
      </motion.div>
    </AnimatePresence>
  );
};

const routes: UrlRoute[] = [
  {
    type: "route",
    title: "Home",
    icon: <Home className="text-gray-11" />,
    href: "/",
  },
  {
    type: "route",
    title: "Craft",
    icon: <Craft className="text-gray-11" />,
    href: "/craft",
  },
  {
    type: "route",
    title: "Projects",
    icon: <Projects className="text-gray-11" />,
    href: "/projects",
  },
];

const themes: ThemeOption[] = [
  {
    type: "theme",
    title: "Toggle Theme",
    icon: null,
    value: "toggle",
  },
];

const AppLeDock = () => {
  const isMobile = useMediaQuery("(max-width: 767px)");
  let mouseX = useMotionValue(Infinity);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isMobile) return;
      mouseX.set(e.pageX);
    },
    [mouseX, isMobile]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      mouseX.set(Infinity);
    },
    [mouseX]
  );

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="mx-auto flex h-16 items-end rounded-full bento-outer w-auto z-[9999] p-1"
    >
      <div className="flex items-end gap-4 px-2 pb-2 h-full min-w-fit bento-inner rounded-full">
        {[...routes, ...themes].map((item, index) => {
          const allItems = [...routes, ...themes];
          const isLast = index === allItems.length - 1;
          const nextItem = allItems[index + 1];

          const needsSeparator =
            !isLast && item.type === "route" && nextItem?.type === "theme";

          if (item.type === "route") {
            return (
              <React.Fragment key={`${item.type}-${item.title}`}>
                <Link href={item.href}>
                  <AppIcon mouseX={mouseX} item={item} isMobile={isMobile} />
                </Link>
                {needsSeparator && <hr className="dock-seperator" />}
              </React.Fragment>
            );
          }

          if (item.type === "theme") {
            const { setTheme, resolvedTheme } = useTheme();
            const isDark = resolvedTheme === "dark";

            const toggleTheme = () => {
              setTheme(isDark ? "light" : "dark");
            };

            const themedIcon: ThemeOption = {
              ...item,
              icon: (
                <AnimatedThemeIcon isDark={isDark} className="text-gray-11" />
              ),
            };

            return (
              <motion.button
                key={`${item.type}-${item.title}`}
                onClick={toggleTheme}
                transition={{ duration: 0.15 }}
              >
                <AppIcon
                  mouseX={mouseX}
                  item={themedIcon}
                  isMobile={isMobile}
                />
              </motion.button>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

type AppIconProps = {
  item: LinkItem;
  mouseX: MotionValue<number>;
  isMobile: boolean;
};

const AppIcon = ({ mouseX, item, isMobile }: AppIconProps) => {
  const controls = useAnimation();
  const handleBounce = useCallback(() => {
    if (isMobile) return;
    controls.start({
      y: [14, -24, 0],
      transition: {
        duration: 0.8,
        times: [0, 0.4, 1],
        ease: [0.2, 0.8, 0.2, 1],
      },
    });
  }, [controls, isMobile]);

  const path = usePathname();
  const isActive = item.type === "route" && item.href === path;

  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-200, 0, 200], [40, 80, 40]);
  const width = useSpring(widthSync, {
    damping: 15,
    mass: 0.1,
    stiffness: 200,
  });

  const sizeIconSync = useTransform(distance, [-200, 0, 200], [20, 40, 20]);
  const sizeIcon = useSpring(sizeIconSync, {
    damping: 15,
    mass: 0.1,
    stiffness: 200,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!hovered) {
        setHovered(true);
      }
    },
    [hovered]
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      setHovered(false);
    },
    []
  );

  return (
    <div className="relative">
      <AnimatePresence>
        {hovered && !isMobile && (
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 2,
            }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 text-xs whitespace-nowrap rounded-4xl corner-squircle liquid-shades-dynamic z-[9999] font-sans"
          >
            {item.title}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div animate={controls} onTap={handleBounce}>
        <div className="relative">
          <motion.div
            ref={ref}
            style={{ width }}
            onMouseEnter={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="liquid-shades-dynamic w-10 aspect-square rounded-full flex items-center justify-center"
          >
            <motion.div
              className="flex items-center justify-center"
              style={{ width: sizeIcon, height: sizeIcon }}
            >
              {item.icon}
            </motion.div>
          </motion.div>
          <AnimatePresence>
            {isActive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute w-1 h-1 rounded-full -bottom-1.5 left-1/2 -translate-x-1/2 active-app-shadow"
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
