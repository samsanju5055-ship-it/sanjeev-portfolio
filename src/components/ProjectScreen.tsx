import { useState, type CSSProperties } from "react";
import { cardColors, type FeatureCard, type Project } from "../data/projects";
import Icon from "./Icon";
import TechLogo from "./TechLogo";

function Wave() {
  return (
    <svg className="wave" viewBox="0 0 296 40" preserveAspectRatio="none" aria-hidden="true">
      <path style={{ fill: "var(--acc)" }} d="M0 30C60 4 120 34 190 24S270 4 296 2V40H0z" />
      <path fill="#f3faf7" d="M0 34C40 6 110 40 180 32S260 16 296 14V40H0z" />
    </svg>
  );
}

function HeaderArt({ art }: { art: Project["art"] }) {
  return (
    <>
      <svg className="scr-art" viewBox="0 0 296 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {art === "route" ? (
          <>
            <path className="road" d="M-10 62H310M-10 100H310M-10 140H310M198 -10V200M238 -10V200M268 -10V200" />
            <path className="route" pathLength={1} d="M198 140V100H238V62H268" />
            <circle cx="198" cy="140" r="7" fill="#fff" />
            <circle cx="268" cy="62" r="9" style={{ fill: "var(--acc)" }} />
          </>
        ) : (
          <path className="route" pathLength={1} d="M192 112H214L225 88L240 140L253 66L265 112H305" />
        )}
      </svg>
      <Wave />
    </>
  );
}

/** A feature card. Tapping it swaps the short line for more detail. */
function Card({ card }: { card: FeatureCard }) {
  const [open, setOpen] = useState(false);
  const [a, b] = cardColors[card.color];
  return (
    <li>
      <button type="button" style={{ "--a": a, "--b": b } as CSSProperties} aria-expanded={open} onClick={() => setOpen(!open)}>
        <i><Icon name={card.icon} /></i>
        <b>{card.title}</b>
        <small>{open ? card.more : card.text}</small>
        <em><Icon name="chevron" /></em>
      </button>
    </li>
  );
}

export default function ProjectScreen({ project }: { project: Project }) {
  return (
    <div className="scr" style={{ "--head": project.head, "--acc": project.accent } as CSSProperties}>
      <div className="scr-top">
        <HeaderArt art={project.art} />
        <div className="scr-title">
          <span>{project.label}</span>
          <h3>What I <em>{project.verb}</em></h3>
          <p>{project.intro}</p>
        </div>
      </div>
      <ul className="scr-grid">
        {project.cards.map((card) => <Card key={card.title} card={card} />)}
      </ul>
      <p className="scr-banner"><i><Icon name="gear" /></i>{project.banner}</p>
      <ul className="scr-tech">
        {project.tech.map((name) => <li key={name}><TechLogo name={name} /></li>)}
      </ul>
    </div>
  );
}
