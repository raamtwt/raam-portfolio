"use client";

import { useEffect, useState } from "react";

const DateTime = () => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  };

  const parts = new Intl.DateTimeFormat("en-US", options).formatToParts(
    dateTime
  );
  const partValues = parts.reduce(
    (acc, part) => {
      if (part.type !== "literal") {
        acc[part.type] = part.value;
      }
      return acc;
    },
    {} as Record<string, string>
  );

  const formattedDateTime = `${partValues.weekday} ${partValues.day} ${partValues.month}  ${partValues.hour}:${partValues.minute}`;

  return (
    <div className="font-sans text-[9px] text-white">{formattedDateTime}</div>
  );
};

export default DateTime;
