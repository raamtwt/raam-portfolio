import { easeInOut, motion } from "motion/react";

const AnimatedThemeIcon = ({
  className,
  isDark,
}: {
  className: string;
  isDark: boolean;
}) => (
  <motion.svg
    width="100%"
    height="100%"
    viewBox="0 0 24 24"
    color="var(--color-gray-11)"
    fill="none"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    stroke="currentColor"
    className={className}
    initial={false}
    animate={{ rotate: isDark ? 40 : 90 }}
    transition={{
      duration: 0.6,
      ease:easeInOut
    }}
  >
    <defs>
      <mask id="myMask2">
        <rect x="0" y="0" width="100%" height="100%" fill="white"></rect>
        <motion.circle
          r="9"
          fill="black"
          initial={false}
          animate={{ cx: isDark ? "50%" : "100%", cy: isDark ? "23%" : "0%" }}
          transition={{ duration: 0.5, ease: easeInOut }}
        ></motion.circle>
      </mask>
    </defs>

    <motion.circle
      cx="12"
      cy="12"
      fill="var(--color-gray-11)"
      mask="url(#myMask2)"
      initial={false}
      animate={{ r: isDark ? "9" : "5" }}
      transition={{ duration: 0.5, ease: easeInOut }}
    ></motion.circle>
    <motion.g
      stroke="currentColor"
      initial={false}
      animate={{ opacity: isDark ? "0" : "1", scale: isDark ? "0.8" : "1" }}
      transition={{
        duration: 0.4,
        ease: easeInOut,
      }}
    >
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </motion.g>
  </motion.svg>
);

export default AnimatedThemeIcon;
