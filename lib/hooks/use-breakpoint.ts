import { useState, useEffect } from "react";

export const useBreakpoint = (width: number) => {
  const [isBelow, setIsBelow] = useState(false);

  useEffect(() => {
    const handleresize = () => {
      setIsBelow(window.innerWidth < width);
    };
    handleresize();
    window.addEventListener("resize", handleresize);
    return () => window.removeEventListener("resize", handleresize);
  }, [width]);
  return isBelow;
};
