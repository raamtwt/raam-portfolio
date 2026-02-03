import { div } from "motion/react-client";

import { GitHub, Linkedin, Peerlist, X } from "@/components/icons/dock-icons";

const socials: UrlSocial[] = [
  {
    title: "Twitter",
    icon: <X className="text-gray4 size-4" />,
    href: "https://x.com/raamtwt",
  },
  {
    title: "GitHub",
    icon: <GitHub className="text-gray4 size-4" />,
    href: "https://github.com/raamtwt",
  },
  {
    title: "Linkedin",
    icon: <Linkedin className="text-gray4 size-4" />,
    href: "https://www.linkedin.com/in/raamtwt/",
  },
  {
    title: "Peerlist",
    icon: <Peerlist className="text-gray4 size-4" />,
    href: "https://peerlist.io/ram720800",
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-2.5">
      {socials.map((social, i) => (
        <a
          key={i}
          href={social.href}
          rel="noopener noreferrer"
          target="_blank"
          className="px-1.5 py-1 rounded-md shadow-outer inline-flex items-center gap-1 text-xs font-normal cursor-pointer"
        >
          {social.icon} {social.title}
        </a>
      ))}
    </div>
  );
};

export default Socials;
