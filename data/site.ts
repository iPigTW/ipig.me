import type { IconType } from "react-icons";
import {
  FaDownload,
  FaGithub,
  FaDiscord,
  FaGraduationCap,
  FaImage,
  FaYoutube,
} from "react-icons/fa";
import {
  SiCloudflare,
  SiCss3,
  SiDiscord,
  SiGit,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";

// ---------------------------------------------------------------------------
// All site content lives in this file — edit it to update the website.
// ---------------------------------------------------------------------------

export const profile = {
  name: "iPig",
  handle: "iPigTW",
  age: 15,
  avatar: "/ipig.png",
  tagline: "15-year-old developer from Taiwan",
  location: "Taiwan",
  codingSince: 2020,
  publicRepos: 57,
};

/** Words cycled through by the typewriter in the hero. */
export const roles = [
  "Discord bots",
  "study apps",
  "web experiences",
  "open-source tools",
];

export type Social = {
  label: string;
  handle: string;
  href: string;
  icon: IconType;
  color: string;
  note: string;
};

export const socials: Social[] = [
  {
    label: "Discord",
    handle: "ipigdev",
    href: "https://discord.com/users/1113319860760494161",
    icon: FaDiscord,
    color: "#5865F2",
    note: "Im always online btw",
  },
  {
    label: "GitHub",
    handle: "@iPigTW",
    href: "https://github.com/iPigTW",
    icon: FaGithub,
    color: "#e6edf3",
    note: "All of my code",
  },
  {
    label: "YouTube",
    handle: "@ipigtaiwan",
    href: "https://youtube.com/@ipigtaiwan",
    icon: FaYoutube,
    color: "#FF0033",
    note: "Maimai videos and my black history",
  },
];

export type Skill = { icon: IconType; label: string; color: string };
export type SkillGroup = { title: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      { icon: SiTypescript, label: "TypeScript", color: "#3178C6" },
      { icon: SiJavascript, label: "JavaScript", color: "#F7DF1E" },
      { icon: SiPython, label: "Python", color: "#8CC84B" },
      { icon: SiGo, label: "Go", color: "#00ADD8" },
    ],
  },
  {
    title: "Frameworks & tools",
    skills: [
      { icon: SiReact, label: "React", color: "#61DAFB" },
      { icon: SiNextdotjs, label: "Next.js", color: "#ffffff" },
      { icon: SiNodedotjs, label: "Node.js", color: "#5FA04E" },
      { icon: SiGit, label: "Git", color: "#F05032" },
    ],
  },
  {
    title: "Also into",
    skills: [
      { icon: SiDiscord, label: "Discord bots", color: "#5865F2" },
      { icon: SiCloudflare, label: "Cloudflare Pages", color: "#F6821F" },
      { icon: SiHtml5, label: "HTML & CSS", color: "#E34F26" },
      { icon: SiCss3, label: "Web design", color: "#1572B6" },
    ],
  },
];

export type Project = {
  name: string;
  description: string;
  tech: string[];
  icon: IconType;
  color: string;
  href: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: "CAPReview",
    description:
      "A review app built for students preparing for Taiwan's CAP exam",
    tech: ["TypeScript", "Web app"],
    icon: FaGraduationCap,
    color: "#7788f7",
    href: "https://github.com/iPigTW/CAPReview",
    live: "https://capreview.pages.dev",
  },
  {
    name: "saucebot",
    description:
      "A Discord bot that finds the source of any picture dropped into chat",
    tech: ["Python", "Discord"],
    icon: FaImage,
    color: "#8CC84B",
    href: "https://github.com/iPigTW/saucebot",
  },
  {
    name: "ytdlp-gui",
    description:
      "A easy-to-use GUI for yt-dlp",
    tech: ["Go", "Desktop"],
    icon: FaDownload,
    color: "#00ADD8",
    href: "https://github.com/iPigTW/ytdlp-gui",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
