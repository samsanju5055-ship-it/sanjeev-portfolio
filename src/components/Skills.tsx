import { useState, type CSSProperties, type PointerEvent } from "react";
import { skillCards, type SkillCard } from "../data/content";
import Icon from "./Icon";
import { skillIcons } from "./skillIcons";
import useInView from "./useInView";

/** The card leans towards the mouse, with a light under the pointer. */
function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);
  card.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
  card.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
}

function level(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--rx");
  event.currentTarget.style.removeProperty("--ry");
}

const order = (n: number) => ({ "--n": n }) as CSSProperties;

/** The arrow reveals a few more skills and where they were used. */
function Card({ card, index }: { card: SkillCard; index: number }) {
  const [open, setOpen] = useState(false);
  const [ref, seen] = useInView<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className={`skill ${card.icon}${card.wide ? " wide" : ""}${seen ? " in" : ""}`}
      style={{ "--tone": card.color, "--d": `${0.3 + (index % 4) * 0.12}s` } as CSSProperties}
      onPointerMove={tilt}
      onPointerLeave={level}
    >
      <span className="skill-icon" aria-hidden="true">{skillIcons[card.icon]}</span>
      <div className="skill-head">
        <h3>{card.title}</h3>
        <p>{card.text}</p>
      </div>
      <button type="button" aria-expanded={open} aria-label={`More about ${card.title}`} onClick={() => setOpen(!open)}>
        <Icon name="chevron" />
      </button>
      <ul>
        {card.items.map((item, n) => <li key={item} style={order(n)}>{item}</li>)}
        {open && card.more?.map((item, n) => <li key={item} className="extra" style={order(n)}>{item}</li>)}
      </ul>
      {open && <p className="used">{card.used}</p>}
    </li>
  );
}

const marks = ["</>", "{ }", "( )", "=>", "[ ]", "#", "&&"];
const symbols = Array.from({ length: 16 }, (_, i) => ({
  text: marks[i % marks.length],
  style: {
    left: `${(i * 61) % 97}%`,
    "--s": `${16 + ((i * 7) % 26)}px`,
    "--t": `${11 + ((i * 3) % 9)}s`,
    "--d": `${-((i * 1.7) % 14)}s`,
  } as CSSProperties,
}));

/** Names for the sliding ribbon, taken from the cards. */
const ribbon = [...new Set(skillCards.flatMap((card) => card.items))].filter((name) => name.length < 20).slice(0, 18);

const letters = (text: string, from: number) =>
  [...text].map((letter, i) => (
    <i key={i} style={{ "--d": `${0.15 + (from + i) * 0.08}s` } as CSSProperties}>{letter}</i>
  ));

export default function Skills() {
  const [header, seen] = useInView<HTMLElement>();
  return (
    <section id="skills">
      <div className="sky" aria-hidden="true">
        {symbols.map((symbol, i) => <span key={i} style={symbol.style}>{symbol.text}</span>)}
      </div>
      <div className="skills-inner">
        <header ref={header} className={seen ? "go" : undefined}>
          <span className="pill">⭐ My Expertise</span>
          <h2 aria-label="Skills">
            <span aria-hidden="true">{letters("Ski", 0)}<em>{letters("lls", 3)}</em></span>
          </h2>
          <p>Java, Spring Boot, React and more</p>
          <span className="code-tile" aria-hidden="true">&lt;/&gt;</span>
        </header>
        <ul className="skill-grid">
          {skillCards.map((card, i) => <Card key={card.title} card={card} index={i} />)}
        </ul>
      </div>
      <div className="ribbon" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy}>
            {ribbon.map((name) => <span key={name}>{name} <b>★</b></span>)}
          </div>
        ))}
      </div>
    </section>
  );
}
