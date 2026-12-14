import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NAME, PHOTO, ROLE } from "../data/profile";
import { projects, type ProjectId } from "../data/projects";
import Icon from "./Icon";
import type { Tab } from "./TabBar";

interface Props {
  /** True once the splash screen has finished. */
  started: boolean;
  /** True while the home screen is the one being looked at. */
  live: boolean;
  onSelect: (tab: Tab) => void;
  onOpen: (id: ProjectId, opener: HTMLElement) => void;
}

const lines = [ROLE, "I build with Java and Spring Boot", "React on the front end"];

/** Holds a line, deletes it, then types the next one. */
function useTyping(running: boolean) {
  const [state, setState] = useState({ line: 0, length: lines[0].length, deleting: false });
  useEffect(() => {
    if (!running) return;
    const full = !state.deleting && state.length === lines[state.line].length;
    const timer = setTimeout(
      () => {
        if (full) setState({ ...state, deleting: true, length: state.length - 1 });
        else if (state.deleting && state.length === 0) setState({ line: (state.line + 1) % lines.length, length: 0, deleting: false });
        else setState({ ...state, length: state.length + (state.deleting ? -1 : 1) });
      },
      full ? 1700 : state.deleting ? 28 : 65,
    );
    return () => clearTimeout(timer);
  }, [running, state]);
  return lines[state.line].slice(0, state.length);
}

export default function HomeView({ started, live, onSelect, onOpen }: Props) {
  const typed = useTyping(live);
  const [count, setCount] = useState(0);
  const [slide, setSlide] = useState(0);
  const [held, setHeld] = useState(false); // the visitor is on the cards, so they stay still
  const deck = useRef<HTMLDivElement>(null);

  // the project count climbs from zero, once
  useEffect(() => {
    if (!live || count >= projects.length) return;
    const timer = setTimeout(() => setCount(count + 1), count === 0 ? 900 : 220);
    return () => clearTimeout(timer);
  }, [live, count]);

  useEffect(() => {
    if (!live || held) return;
    const timer = setTimeout(() => {
      const row = deck.current!;
      const card = row.children[(slide + 1) % projects.length] as HTMLElement;
      row.scrollTo({ left: card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
    }, 2600);
    return () => clearTimeout(timer);
  }, [live, held, slide]);

  /** The card nearest the middle is the current one, however it got there. */
  function findSlide() {
    const row = deck.current!;
    const middle = row.scrollLeft + row.clientWidth / 2;
    const distances = [...row.children].map((card) => {
      const { offsetLeft, offsetWidth } = card as HTMLElement;
      return Math.abs(offsetLeft + offsetWidth / 2 - middle);
    });
    setSlide(distances.indexOf(Math.min(...distances)));
  }

  return (
    <div className={started ? "home go" : "home"}>
      <div className="app-head">
        <span className="blob" aria-hidden="true" />
        <span className="blob" aria-hidden="true" />
        <span className="blob" aria-hidden="true" />
        <div className="avatar"><img src={PHOTO} alt={NAME} /></div>
        <p className="hello">Hello, I'm</p>
        <h2 aria-label={NAME}>
          {[...NAME].map((letter, i) => (
            <i key={i} aria-hidden="true" style={{ "--d": `${0.35 + i * 0.05}s` } as CSSProperties}>{letter}</i>
          ))}
        </h2>
        <p className="typed">
          <span className="sr">{ROLE}</span>
          <span aria-hidden="true">{typed}</span>
        </p>
      </div>
      <div className="app-body">
        <div className="quick">
          <button type="button" onClick={() => onSelect("projects")}><b>{count}</b>Projects</button>
          <button type="button" onClick={() => onSelect("skills")}><b><Icon name="code" /></b>Skills</button>
          <button type="button" onClick={() => onSelect("hire")}><b><Icon name="mail" /></b>Hire me</button>
        </div>
        <h4>Featured work</h4>
        <div
          className="slides"
          ref={deck}
          onScroll={findSlide}
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onPointerCancel={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={i === slide ? "now" : undefined}
              style={{ "--c": p.slideColor, "--d": `${1.1 + i * 0.12}s` } as CSSProperties}
              onClick={(e) => onOpen(p.id, e.currentTarget)}
            >
              <b>{p.name}</b>
              <small>{p.tagline}</small>
            </button>
          ))}
        </div>
        <div className="dots" aria-hidden="true">
          {projects.map((p, i) => <i key={p.id} className={i === slide ? "now" : undefined} />)}
        </div>
      </div>
    </div>
  );
}
