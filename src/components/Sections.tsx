import { useState, type CSSProperties } from "react";
import { EMAIL, LINKEDIN, NAME, PHONE_LINK, RESUME, ROLE } from "../data/profile";
import Icon, { type IconName } from "./Icon";
import useInView from "./useInView";

const ways: { label: string; icon: IconName; href: string; newTab?: boolean }[] = [
  { label: "Email", icon: "mail", href: `mailto:${EMAIL}` },
  { label: "Call", icon: "call", href: PHONE_LINK },
  { label: "LinkedIn", icon: "linkedin", href: LINKEDIN, newTab: true },
  { label: "Resume", icon: "doc", href: RESUME, newTab: true },
];

const COPY = `${EMAIL} · Copy`;

export function Contact() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [note, setNote] = useState(COPY);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setNote("Copied ✓");
    } catch {
      setNote(EMAIL); // the address is selectable, so it can still be copied by hand
      return;
    }
    setTimeout(() => setNote(COPY), 1600);
  }

  return (
    <section id="contact">
      <div ref={ref} className={seen ? "strip in" : "strip"}>
        <div>
          <h2>Let's talk.</h2>
          <p>Java Full Stack Developer · Hyderabad</p>
          <button type="button" className="copy" onClick={copy}>{note}</button>
        </div>
        <ul>
          {ways.map((way, i) => (
            <li key={way.label} style={{ "--d": `${0.15 + i * 0.08}s` } as CSSProperties}>
              <a href={way.href} {...(way.newTab && { target: "_blank", rel: "noopener" })}>
                <Icon name={way.icon} />
                {way.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <footer>{NAME} · {ROLE}</footer>
    </section>
  );
}
