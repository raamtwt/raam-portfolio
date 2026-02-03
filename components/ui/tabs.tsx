"use client";

import { useState } from "react";

import { motion } from "motion/react";

import { Cancel } from "@/components/icons/shared-icons";

const tabs = [
  { id: "tab1", label: "Projects", color: "#ff5800" },
  { id: "tab2", label: "Writings", color: "#e10600" },
  { id: "tab3", label: "Crafts", color: "#ff5800" },
];

const ChromeTabs = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <ul className="relative flex items-center p-2">
      {tabs.map((tab) => (
        <li key={tab.id} className="relative mt-1 group">
          <button
            onClick={() => setActiveTab(tab.id)}
            className={`relative z-20 block h-6 px-2 text-[10px] transition-color duration-200 ${
              activeTab === tab.id ? "text-black" : "text-black/50"
            }`}
          >
            <div className="flex items-center justify-center gap-x-6">
              <div className="flex items-center gap-x-2">
                <div className={`h-2 w-2 rounded-full bg-[#ff5800]`}></div>
                {tab.label}
              </div>
              <Cancel className="size-2" />
            </div>
          </button>
          <div className="absolute -right-[1px] top-1.5">
            <div className="h-3 w-[1.5px] rounded-[2px] bg-gray-300" />
          </div>
          {activeTab === tab.id && (
            <motion.div
              layoutId="active-pill"
              className="absolute inset-x-0 bottom-0 top-0.5 z-0 rounded-t-[12px] bg-white shadow-[1px_0px_2px_0px_rgba(0,0,0,0.1),-1px_0px_2px_0px_rgba(0,0,0,0.1)] corner-t-squircle"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* left curve */}
              <div className="absolute bottom-[1px] -left-[6px] h-[7px] w-[7px]">
                <div className="h-full w-full rounded-br-full bg-transparent shadow-[3px_3px_0px_0px_#fff]"></div>
              </div>
              {/* right curve */}
              <div className="absolute bottom-[1px] -right-[6px] h-[7px] w-[7px]">
                <div className="h-full w-full rounded-bl-full bg-transparent shadow-[-3px_3px_0px_0px_#fff]"></div>
              </div>
            </motion.div>
          )}
          {activeTab !== tab.id && (
            <div className="absolute inset-x-0 inset-y-1 z-0 rounded-[4px] group-hover:bg-[#e2e2e2] ml-1"></div>
          )}
        </li>
      ))}
      <Cancel className="size-2 rotate-45 ml-1 mt-1" />
    </ul>
  );
};

export default ChromeTabs;
