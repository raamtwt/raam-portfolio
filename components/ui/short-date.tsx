"use client";

import { useEffect, useState } from "react";

const ShortDate = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDate(new Date());
    }, 1000); // Update once an hour
    return () => clearInterval(interval);
  }, []);

  const options: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  };

  const formattedDate = new Intl.DateTimeFormat("en-US", options).format(date);

  return (
    <div className="font-sans text-[17px] font-bold text-white1">
      {formattedDate}
    </div>
  );
};

export default ShortDate;
