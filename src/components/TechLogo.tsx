import type { ReactNode } from "react";

export type TechName =
  | "React Native" | "Expo" | "Expo Router" | "Firebase" | "Google Maps" | "Stripe" | "Supabase"
  | "TypeScript" | "AsyncStorage" | "REST APIs" | "IAP"
  | "Java" | "Spring Boot" | "React" | "MySQL" | "AWS";

const expo = (
  <svg viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="3.5" strokeLinejoin="round"><path d="M4 19L12 5l8 14" /></svg>
);

/** Names without a logo here are shown as text only. */
const logos: Partial<Record<TechName, ReactNode>> = {
  "React Native": (
    <svg viewBox="0 0 24 24" fill="none" stroke="#149eca" strokeWidth="1.4">
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.8" fill="#149eca" />
    </svg>
  ),
  Expo: expo,
  "Expo Router": expo,
  Firebase: <svg viewBox="0 0 24 24"><path fill="#ffa000" d="M5 18L8 3l4 7 2-3 5 11-7 4z" /><path fill="#ffca28" d="M5 18l10-9 4 9-7 4z" /></svg>,
  "Google Maps": <svg viewBox="0 0 24 24"><path fill="#ea4335" d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z" /><path fill="#34a853" d="M12 22S9 18.6 7 15l8-8z" /><circle cx="12" cy="9" r="2.6" fill="#fff" /></svg>,
  Stripe: <svg viewBox="0 0 24 24"><text x="12" y="20" textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize="23" fill="#635bff">S</text></svg>,
  Supabase: <svg viewBox="0 0 24 24"><path fill="#3ecf8e" d="M13 2L4 14h8v8l9-12h-8z" /></svg>,
};

export default function TechLogo({ name }: { name: TechName }) {
  return <>{logos[name]}{name}</>;
}
