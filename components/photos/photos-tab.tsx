"use client";

import React from "react";
import { useState } from "react";

import { motion } from "motion/react";

import { Grid, Heart, Location, Paw } from "@/components/icons/shared-icons";

interface TabItem {
  id: string;
  IconComponent: React.ElementType;
}

const tabs: TabItem[] = [
  {
    id: "tab1",
    IconComponent: Grid,
  },
  {
    id: "tab2",
    IconComponent: Location,
  },
  {
    id: "tab3",
    IconComponent: Heart,
  },
  {
    id: "tab4",
    IconComponent: Paw,
  },
];

const PhotosTab = () => {
  const [currentTab, setCurrentTab] = useState(tabs[0].id);
  return (
    <ul className="py-1 px-2 rounded-full flex items-center justify-between gap-x-8 liquid-shades">
      {tabs.map((tab) => {
        const Icon = tab.IconComponent;
        return (
          <li className="relative" key={tab.id}>
            <button
              onClick={() => setCurrentTab(tab.id)}
              className="relative z-10 block px-3 py-1"
            >
              <Icon
                className={`relative size-5 transition-color duration-200 ${
                  currentTab === tab.id ? "text-black" : "text-white"
                } `}
              />
            </button>
            {currentTab === tab.id && (
              <motion.div
                layoutId="photos-tabs"
                className="absolute inset-0 z-0 bg-white rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              ></motion.div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default PhotosTab;
