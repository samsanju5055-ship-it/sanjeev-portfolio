import { useEffect, useRef, useState, type RefObject } from "react";
import { PHOTO, ROLE } from "../data/profile";

interface Props {
  /** The splash starts once this element is on screen. */
  phone: RefObject<HTMLDivElement | null>;
  done: boolean;
  onDone: () => void;
}

export default function Splash({ phone, done, onDone }: Props) {
  const [playing, setPlaying] = useState(false);
  const finish = useRef(onDone);
  finish.current = onDone;

  useEffect(() => {
    let timer: number | undefined;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        setPlaying(true);
        timer = window.setTimeout(() => finish.current(), 3400);
      },
      { threshold: 0.5 },
    );
    watcher.observe(phone.current!);

    // a page link should not leave the splash waiting
    const skip = () => finish.current();
    addEventListener("hashchange", skip);
    return () => {
      watcher.disconnect();
      clearTimeout(timer);
      removeEventListener("hashchange", skip);
    };
  }, [phone]);

  return (
    <button type="button" className={`splash${playing ? " play" : ""}${done ? " done" : ""}`} inert={done} onClick={onDone}>
      <img src={PHOTO} alt="" />
      <span className="s-hello">Hello.</span>
      <span className="s-name">I'm Sanjeev</span>
      <span className="s-role">{ROLE}</span>
      <span className="s-load" aria-hidden="true"><i /></span>
      <small>Tap to skip</small>
    </button>
  );
}
