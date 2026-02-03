"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

import Image from "next/image";

import { AnimatePresence, motion } from "motion/react";

import { X } from "@/components/icons/dock-icons";
import { ArrowUp, Information, Mail } from "@/components/icons/shared-icons";

import raamtwt from "@/assets/images/twtnew.webp";

const CONFIG = {
  botName: "raam",
  botAvatar: raamtwt,
  initialMessage:
    "want to work together? just want to chat? send me a text here",
  links: {
    mail: "mailto:example@email.com",
    twitter: "https://x.com/raamtwt",
  },
};

interface FormData {
  name: string;
  email: string;
  message: string;
  addOnMessage: string;
}

interface Message {
  id: number;
  sender: "user" | "bot";
  text: string;
  timeStamp: Date;
}

const Contact = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: CONFIG.initialMessage,
      timeStamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [step, setStep] = useState("init");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
    addOnMessage: "",
  });
  //const [isLastMessage, setIsLastMessage] = useState(true);

  const messageEndRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  const scrollToEnd = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
    } else {
      scrollToEnd();
    }
  }, [messages, isTyping]);

  const generateBotResponse = (
    userText: string
  ): { responseText: string; nextStep: string; delay: number } => {
    let responseText = "";
    let nextStep = step;
    let delay = 1500;

    switch (step) {
      case "init":
        //user said a Hello or sounds good,
        responseText = "awesome! let's do it. first off, what's your name?";
        nextStep = "name";
        break;
      case "name":
        // user provide name
        setFormData((prev) => ({ ...prev, name: userText }));
        responseText = `nice to meet you ${
          userText.split(" ")[0]
        }, what's the best email to reach you at?`;
        nextStep = "email";
        break;
      case "email":
        // user provide email
        setFormData((prev) => ({ ...prev, email: userText }));
        responseText =
          "got it. so, what are we building? tell me a bit about your project.";
        nextStep = "details";
        break;
      case "details":
        // user provide project details
        setFormData((prev) => ({ ...prev, message: userText }));
        responseText =
          "sounds interesting! i've sent this to my inbox. i'll get back to you shortly. And feel free to add anything else if you forgot.";
        nextStep = "done";
        submitToBackend({ ...formData, message: userText });
        break;
      case "done":
        setFormData((prev) => ({ ...prev, addOnMessage: userText }));
        responseText = "Got it! I've added that to your message.";
        nextStep = "conversation_end";
        submitToBackend({ ...formData, addOnMessage: userText });
        break;
      case "conversation_end":
        responseText =
          "Thanks! If you'd like to start a new inquiry, feel free to refresh the page.";
        nextStep = "conversation_end";
        break;

      default:
        responseText = "hmm, something went wrong. try refreshing!";
    }
    return { responseText, nextStep, delay };
  };

  const submitToBackend = async (data: FormData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        console.log("Message sent successfully");
      } else {
        console.log("Failed to send message");
      }
    } catch (error) {
      console.error("Something went wrong:", error);
    }
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: inputValue,
      timeStamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    const currentInput = inputValue;
    setInputValue("");
    setIsTyping(true);

    const logic = generateBotResponse(currentInput);

    setTimeout(() => {
      setStep(logic.nextStep);
      setIsTyping(false);

      const botMsg: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: logic.responseText,
        timeStamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    }, logic.delay);
  };

  const lastMessage = messages
    .slice()
    .reverse()
    .find((msg) => msg.sender === "user");

  const lastMessageId = lastMessage ? lastMessage.id : null;

  return (
    <div className="relative w-full h-auto rounded-[12px] max-sm:mb-5 bento-outer p-1">
      <div className="p-3 rounded-[8px] bento-inner">
        <div className="text-xl text-start font-bold mb-4">Contact</div>
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-[600px] h-[500px] mb-10 bg-gray9 shadow-inner rounded-[12px] overflow-hidden flex flex-col">
            {/* iOS header */}
            <div className="bg-gray10 backdrop-blur-md sticky top-0 z-10 border-b border-gray4/20 px-6 py-4 flex max-sm:flex-col items-center sm:justify-between">
              <Image
                src={CONFIG.botAvatar}
                alt="raam"
                width={32}
                height={32}
                className="rounded-full object-cover bg-background overflow-hidden mb-2 shadow-sm sm:hidden "
              />
              <div className="text-center">
                <h2 className="text-sm font-semibold text-gray4">
                  To:{" "}
                  <span className="text-foreground/80">{CONFIG.botName}</span>
                </h2>
              </div>
              <div className="max-sm:hidden">
                <Information className="text-gray4" />
              </div>
            </div>

            {/* chat section */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-background">
              <AnimatePresence initial={false} mode="popLayout">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    layout
                    initial={{ opacity: 0, y: -50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -50, scale: 0.8 }}
                    transition={{
                      opacity: { duration: 0.2 },
                      layout: {
                        type: "spring",
                        bounce: 0.4,
                        duration: messages.indexOf(msg) * 0.05 + 0.3,
                      },
                    }}
                  >
                    <MessageBubble
                      message={msg}
                      isLastMessage={msg.id === lastMessageId}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              {/* Typing animation */}
              {isTyping && (
                <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="relative px-4 py-3 rounded-4xl corner-squircle bg-gray5 flex items-center space-x-1 w-16 h-10 ml-2">
                    <svg
                      aria-hidden="true"
                      width="25"
                      height="13"
                      viewBox="0 0 25 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute bottom-0 -left-[8px] w-5 h-5 text-gray5"
                    >
                      <path
                        d="M10.427 -9.92309e-05C15.1245 1.61813 19.9062 2.21741 24.6146 1.688C20.5159 7.64598 15.0279 11.5739 8.58115 12.4897C5.7054 12.8983 2.82361 12.6813 -3.50703e-05 11.9118C4.21535 9.30399 7.75487 5.18574 10.427 -9.92309e-05Z"
                        fill="currentColor"
                      />
                    </svg>
                    <div className="size-2 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="size-2 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="size-2 rounded-full bg-gray-400 animate-bounce"></div>
                  </div>
                </div>
              )}
              <div ref={messageEndRef}></div>
            </div>

            {/* input msg area */}
            <div className="relative bg-background p-4">
              <span className="pointer-events-none absolute -top-10 left-0 right-0 h-[44px] bg-gradient-to-t from-background via-background/50 to-transparent"></span>
              <div className="flex items-end gap-3 max-w-full">
                <div className="flex gap-3 pb-3 ">
                  <a href={CONFIG.links.mail}>
                    <Mail className="text-gray4 w-5 h-5" />
                  </a>
                  <a href={CONFIG.links.twitter}>
                    <X className="text-gray4 w-5 h-5" />
                  </a>
                </div>

                <form
                  onSubmit={handleSendMessage}
                  className="relative flex flex-1 items-center"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="iMessage"
                    className="w-full bg-gray9 rounded-full border-[1.5px] border-gray4/20 text-foreground text-base py-2 pl-4 pr-10 focus:outline-none focus:border-gray4/40 focus:ring-0 placeholder:text-gray4"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    className={`absolute right-1.5 p-1.5 rounded-full transition-all duration-200 ${
                      inputValue.trim()
                        ? "bg-[#007AFF] text-white hover:bg-blue-600"
                        : "bg-gray7 text-gray4 cursor-not-allowed"
                    }`}
                  >
                    <ArrowUp className="size-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function MessageBubble({
  message,
  isLastMessage,
}: {
  message: Message;
  isLastMessage: boolean;
}) {
  const isBot = message.sender === "bot";

  return (
    <div
      className={`flex w-full ${
        isBot ? "justify-start" : "justify-end"
      } mb-2 group`}
    >
      <div
        className={`relative max-w-[75%] px-4 py-2 rounded-4xl corner-squircle leading-snug text-[17px] ${
          isBot
            ? "bg-gray5 text-foreground ml-2"
            : "bg-[#007AFF] text-white mr-2"
        }`}
      >
        {isBot && (
          <svg
            aria-hidden="true"
            width="25"
            height="13"
            viewBox="0 0 25 13"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute bottom-0 -left-[8px] w-5 h-5 text-gray5"
          >
            <path
              d="M10.427 -9.92309e-05C15.1245 1.61813 19.9062 2.21741 24.6146 1.688C20.5159 7.64598 15.0279 11.5739 8.58115 12.4897C5.7054 12.8983 2.82361 12.6813 -3.50703e-05 11.9118C4.21535 9.30399 7.75487 5.18574 10.427 -9.92309e-05Z"
              fill="currentColor"
            />
          </svg>
        )}
        {!isBot && (
          <>
            <svg
              aria-hidden="true"
              width="25"
              height="13"
              viewBox="0 0 25 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute bottom-0 -right-[8px] w-5 h-5"
            >
              <path
                d="M14.1877 -9.92309e-05C9.49028 1.61813 4.70857 2.21741 0.000189434 1.688C4.09886 7.64598 9.58689 11.5739 16.0336 12.4897C18.9093 12.8983 21.7911 12.6813 24.6148 11.9118C20.3994 9.30399 16.8599 5.18574 14.1877 -9.92309e-05Z"
                fill="#007AFF"
              />
            </svg>
          </>
        )}
        {isLastMessage && (
          <div className="absolute -bottom-4 right-0 text-gray4 text-xs font-semibold">
            Delivered
          </div>
        )}
        {message.text}
      </div>
      {/* <span className="absolute bottom-0 left-6 text-black text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        {message.timeStamp.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span> */}
    </div>
  );
}

export default Contact;
