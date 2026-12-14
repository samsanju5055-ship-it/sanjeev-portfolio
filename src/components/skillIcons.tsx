import type { ReactNode } from "react";
import type { SkillIcon } from "../data/content";

const stroke = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const skillIcons: Record<SkillIcon, ReactNode> = {
  play: (
    <svg viewBox="0 0 24 24">
      <path fill="#00d2ff" d="M4 3l10 9-10 9z" />
      <path fill="#00e676" d="M4 3l13 7.3L14 12z" />
      <path fill="#ff3d47" d="M4 21l13-7.3L14 12z" />
      <path fill="#ffc400" d="M17 10.3l4 1.7-4 1.7-3-1.7z" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24">
      <path fill="#a855f7" d="M12 2l8 3v6c0 5.5-3.5 9.3-8 11-4.500-1.700-8-5.500-8-11V5z" />
      <rect x="8.500" y="11" width="7" height="6" rx="1.200" fill="#22104d" />
      <path {...stroke} stroke="#22104d" strokeWidth="1.800" d="M10 11V9.500a2 2 0 0 1 4 0V11" />
    </svg>
  ),
  puzzle: (
    <svg viewBox="0 0 24 24">
      <path fill="#3fd45f" d="M9 6V5a2.500 2.500 0 0 1 5 0v1h4a1 1 0 0 1 1 1v4h1a2.500 2.500 0 0 1 0 5h-1v4a1 1 0 0 1-1 1h-4v-1.500a2 2 0 0 0-4 0V21H5a1 1 0 0 1-1-1v-4h1.500a2.500 2.500 0 0 0 0-5H4V7a1 1 0 0 1 1-1z" />
    </svg>
  ),
  gear: (
    <svg viewBox="0 0 24 24">
      <path {...stroke} stroke="#ffaa1f" strokeWidth="3.200" d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4M5.300 5.300l2.800 2.800M15.900 15.900l2.800 2.800M18.700 5.300l-2.800 2.800M8.100 15.900l-2.800 2.800" />
      <circle cx="12" cy="12" r="5" {...stroke} stroke="#ffaa1f" strokeWidth="4" />
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24">
      <rect x="6" y="2" width="12" height="20" rx="3" {...stroke} stroke="#14e3d4" strokeWidth="2.400" />
      <path {...stroke} stroke="#14e3d4" strokeWidth="2" d="M10.500 18h3" />
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" {...stroke} stroke="#b668ff" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2c7 6 7 14 0 20M12 2c-7 6-7 14 0 20" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" {...stroke} stroke="#3ee27a" strokeWidth="2.600">
      <path d="M7 7l-5 5 5 5M17 7l5 5-5 5M14 5l-4 14" />
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" fill="#3aa0ff">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 8c1.500 4 14.500 4 16 0v3.500c-1.500 4-14.500 4-16 0zM4 14.500c1.500 4 14.500 4 16 0V18c-1.500 4-14.500 4-16 0z" />
    </svg>
  ),
  wrench: (
    <svg viewBox="0 0 24 24">
      <path fill="#ffb32c" d="M21 6.500a6 6 0 0 1-8 7L6 21a2.100 2.100 0 0 1-3-3l7.500-7a6 6 0 0 1 7-8L14 6.500l.500 3 3 .500z" />
    </svg>
  ),
  award: (
    <svg viewBox="0 0 24 24">
      <path fill="#12d6e8" d="M7 13l-2.500 9 4-2 2 3 1.500-7zM17 13l2.500 9-4-2-2 3-1.500-7z" />
      <circle cx="12" cy="9" r="7" fill="#12d6e8" />
      <path fill="#05233f" d="M12 5.500l1 2.300 2.500.200-1.900 1.600.600 2.400-2.200-1.300-2.200 1.300.600-2.400L8.500 8l2.500-.200z" />
    </svg>
  ),
};
