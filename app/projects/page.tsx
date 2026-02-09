"use client";

import { useEffect, useState } from "react";

import {
  Cross,
  Dollar,
  Heart,
  Home,
  Mail,
  MenuLeft,
  Plus,
  Projects,
  Search,
  SidebarLeft,
} from "@/components/crafts/sidebar/ui/sidebar-icons";

const sidebarItems = [
  { name: "Home", icon: Home, href: "/" },
  { name: "Projects", icon: Projects, href: "/" },
  { name: "Search", icon: Search, href: "/" },
  { name: "Request a Feature", icon: Plus, href: "/" },
  { name: "Opensox Premium", icon: Dollar, href: "/" },
  { name: "Share the love", icon: Heart, href: "/" },
  { name: "Contact", icon: Mail, href: "/" },
];

const page = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPeeking, setIsPeeking] = useState(false);
  const [peekTimeoutId, setPeekTimeoutId] = useState<NodeJS.Timeout | null>(
    null
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false); // New state for mobile sidebar

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
    if (isPeeking) {
      setIsPeeking(false);
    }
  };

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handleButtonMouseEnter = () => {
    if (!isSidebarOpen) {
      if (peekTimeoutId) {
        clearTimeout(peekTimeoutId);
        setPeekTimeoutId(null);
      }
      setIsPeeking(true);
    }
  };

  const handleButtonMouseLeave = () => {
    if (!isSidebarOpen) {
      const timeoutId = setTimeout(() => {
        setIsPeeking(false);
      }, 100);
      setPeekTimeoutId(timeoutId);
    }
  };

  const handleAsideMouseEnter = () => {
    if (!isSidebarOpen) {
      if (peekTimeoutId) {
        clearTimeout(peekTimeoutId);
        setPeekTimeoutId(null);
      }
      if (!isPeeking) {
        setIsPeeking(true);
      }
    }
  };

  const handleAsideMouseLeave = () => {
    if (!isSidebarOpen) {
      setIsPeeking(false);
    }
  };

  useEffect(() => {
    return () => {
      if (peekTimeoutId) {
        clearTimeout(peekTimeoutId);
      }
    };
  }, [peekTimeoutId]);

  return (
    <div
      className={`min-h-dvh max-h-dvh flex flex-col bg-[#fafafa] dark:bg-[#000000] overflow-auto`}
    >
      <header className="relative w-full h-[50px] gap-2 flex items-center justify-between z-20 px-3 sm:px-2">
        <div className="min-w-0 flex items-center">
          {/* Mobile Menu Button and Title */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleMobileSidebar}
              className="p-2 rounded-md hover:bg-[#00000014] dark:hover:bg-[#2e2e2e] cursor-pointer"
            >
              <MenuLeft className="w-4 h-4" />
            </button>
            <span className="text-lg w-4 min-w-4 text-[#00000014] dark:text-[#ffffff25]">
              /
            </span>
            <h1 className="text-2xl font-semibold">Opensox</h1>
          </div>
          <h1 className="hidden sm:flex text-2xl font-semibold">Opensox</h1>
        </div>
        <div className="rounded-full bg-[#ff5800] size-6 mr-2"></div>
      </header>

      {/* Mobile Sidebar */}
      <aside
        data-state={isMobileSidebarOpen ? "open" : "closed"}
        className={`fixed z-50 shadow-lg transition-transform duration-300 ease-in-out inset-y-0 left-0 h-full border-r border-[#00000014] dark:border-[#ffffff25] sm:max-w-sm bg-[#fafafa] dark:bg-[#000000] mt-0 flex max-h-svh w-[300px] flex-col items-stretch gap-0 rounded-none p-0 sm:hidden ${
          isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-2">
          <button
            onClick={toggleMobileSidebar}
            className="p-3 h-12 rounded-md hover:bg-[#00000014] dark:hover:bg-[#2e2e2e] cursor-pointer"
          >
            <Cross className="w-4 h-4" />
          </button>
        </div>
        {/* Sidebar Content (same as desktop) */}
        <div className="flex flex-col p-2 gap-3 items-stretch">
          <div className="flex flex-col items-stretch gap-0.5 w-full min-w-0">
            <ul className="flex flex-col gap-0.5 w-full min-w-0">
              {sidebarItems.map((item) => (
                <li
                  key={item.name}
                  className="relative flex h-8 list-none items-center rounded-md text-[#666666]  dark:text-[#a0a0a0]"
                >
                  <a
                    href={item.href}
                    className="flex items-center justify-start gap-2 px-2 text-sm font-normal outline-hidden size-full whitespace-nowrap min-w-0 "
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      <div className="min-h-0 flex flex-1">
        {/* Desktop Sidebar */}
        <div
          className={`sticky top-0 hidden sm:block origin-left z-50 transition-[width,padding] duration-[260ms] ease-[cubic-bezier(0.31,0.1,0.08,0.96)] delay-0 will-change-[width,padding] ${
            isSidebarOpen ? "w-[240px] p-0" : "w-0 pt-[44px] pb-[16px] px-0"
          }`}
        >
          <aside
            onMouseEnter={handleAsideMouseEnter}
            onMouseLeave={handleAsideMouseLeave}
            data-state={isSidebarOpen ? "expanded" : "collapsed"}
            className={`z-20 h-full flex flex-col rounded-lg rounded-l-none w-[240px] overflow-visible transition-transform duration-[260ms] ease-[cubic-bezier(0.31,0.1,0.08,0.96)] ${
              isSidebarOpen || isPeeking
                ? "translate-x-0 scale-100"
                : "-translate-x-[242px] scale-[0.99]"
            } ${
              isSidebarOpen
                ? "bg-[#fafafa] dark:bg-[#000000]"
                : isPeeking
                  ? "border-[1px] border-l-0 border-[#00000014] dark:border-[#ffffff25] bg-[#fafafa] dark:bg-[#000000] z-50"
                  : "bg-none border-transparent"
            }`}
          >
            <div className="flex flex-col p-2 gap-3 items-stretch">
              <div className="flex flex-col items-stretch gap-0.5 w-full min-w-0">
                <ul className="flex flex-col gap-0.5 w-full min-w-0">
                  {sidebarItems.map((item) => (
                    <li
                      key={item.name}
                      className="relative flex h-8 list-none items-center rounded-md text-[#666666] hover:text-[#000000] dark:text-[#a0a0a0] dark:hover:text-[#ededed] hover:bg-[#00000014] dark:hover:bg-[#2e2e2e]"
                    >
                      <a
                        href={item.href}
                        className="flex items-center justify-start gap-2 px-2 text-sm font-normal outline-hidden size-full whitespace-nowrap min-w-0 "
                      >
                        <item.icon className="w-4 h-4" />
                        <span
                          className={`transition-opacity duration-100 ease-in-out ${
                            isSidebarOpen || isPeeking
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        >
                          {item.name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
        <div className="relative flex flex-1 flex-col min-w-0">
          <main className="relative m-2 mt-0 flex-1 grow overflow-y-auto border-[1px] border-[#00000014] dark:border-[#ffffff25] bg-[#ffffff] dark:bg-[#0a0a0a] rounded-[6px]">
            <header className="flex flex-col shrink-0 absolute inset-x-0 top-0 z-10 w-full border-t transition-colors sm:border-b sm:border-t-0 border-transparent bg-transparent">
              <div className="shrink-0 items-center gap-3 pl-4 sm:pl-2 pr-3 sm:pr-2 h-12 sm:mx-0 hidden sm:flex z-30">
                <button
                  onClick={toggleSidebar}
                  onMouseEnter={handleButtonMouseEnter}
                  onMouseLeave={handleButtonMouseLeave}
                  className="p-2 rounded-md hover:bg-[#00000014] dark:hover:bg-[#2e2e2e] cursor-pointer"
                >
                  <SidebarLeft
                    className={`w-4 h-4 transition-transform duration-200`}
                  />
                </button>
              </div>
            </header>
            <div className="flex flex-col h-full items-center justify-center gap-8">
              <div className="flex flex-1 flex-col z-0 overflow-clip px-6 gap-24 w-full "></div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default page;
