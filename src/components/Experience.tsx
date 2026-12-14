import { useState, type CSSProperties } from "react";
import { timeline, type TimelineItem } from "../data/content";
import Icon from "./Icon";

const tone = (item: TimelineItem) => ({ "--tone": item.color }) as CSSProperties;

/** Details of the entry picked on the line. */
function Details({ item }: { item: TimelineItem }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="exp-panel" style={tone(item)} aria-live="polite">
      <h3>{item.title}</h3>
      <small>{item.meta}{item.badge && item.badge !== "Current" ? ` · ${item.badge}` : ""}</small>
      {item.text && <p>{item.text}</p>}
      <ul className="stack">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      {item.points && (
        <>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
            What I built <Icon name="chevron" />
          </button>
          {open && <ul className="built">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
        </>
      )}
    </article>
  );
}

export default function Experience() {
  const [picked, setPicked] = useState(timeline[0]);
  return (
    <section id="experience">
      <div className="exp-inner">
        <h2>Experi<em>ence</em></h2>
        <ul className="exp-line">
          {timeline.map((item) => (
            <li key={item.title} style={tone(item)}>
              <button type="button" aria-pressed={item === picked} onClick={() => setPicked(item)}>
                <i aria-hidden="true"><Icon name={item.icon} /></i>
                <b>{item.short}</b>
                <small>{item.when}</small>
              </button>
            </li>
          ))}
        </ul>
        {/* the key gives each entry a fresh panel, so it animates in and starts closed */}
        <Details key={picked.title} item={picked} />
      </div>
    </section>
  );
}
