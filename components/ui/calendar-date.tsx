"use client";

import { useEffect, useState } from "react";

const CalendarDate = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDate(new Date());
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, []);

  const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const weekday = date
    .toLocaleString("en-US", { weekday: "short" })
    .toUpperCase();
  const day = date.getDate();

  const prevDay = new Date(date);
  prevDay.setDate(day - 1);
  const prevDayNumber = prevDay.getDate();

  const nextDay = new Date(date);
  nextDay.setDate(day + 1);
  const nextDayNumber = nextDay.getDate();

  return (
    <div className="flex items-center justify-center gap-3">
      <div className="text-sm text-white font-bold">{month}</div>
      <div className="flex flex-col items-center gap-1">
        <div className="text-[8px] text-center font-medium text-gray4">
          {weekday}
        </div>
        <div className="flex -mt-2 gap-2">
          <span className="text-[9px] text-gray4">{prevDayNumber}</span>
          <span className="text-[14px] text-blue-500 font-bold">{day}</span>
          <span className="text-[9px] text-gray4">{nextDayNumber}</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarDate;
