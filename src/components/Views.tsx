import { useState, type CSSProperties, type ReactNode, type UIEvent } from "react";
import { skillCards, timeline } from "../data/content";
import { EMAIL, LINKEDIN, NAME, PHONE, PHONE_LINK, PHOTO, RESUME, ROLE } from "../data/profile";
import { projects, type ProjectId } from "../data/projects";
import Icon from "./Icon";
import { skillIcons } from "./skillIcons";

type OpenProject = (id: ProjectId, opener: HTMLElement) => void;

interface ViewProps {
  active: boolean;
  /** True while something else covers the screens. */
  covered: boolean;
  className?: string;
  onScroll?: (event: UIEvent<HTMLDivElement>) => void;
  children: ReactNode;
}

/** One tab screen. All stay mounted so each keeps its scroll position. */
export function View({ active, covered, className, onScroll, children }: ViewProps) {
  const classes = ["view", className, active && "on"].filter(Boolean).join(" ");
  return (
    <div className={classes} inert={!active || covered} onScroll={onScroll}>
      {children}
    </div>
  );
}

export function ProjectsView({ onOpen }: { onOpen: OpenProject }) {
  return (
    <>
      <h3 className="bar-title">Projects</h3>
      <div className="app-body">
        {projects.map((p) => (
          <button key={p.id} type="button" className="row" onClick={(e) => onOpen(p.id, e.currentTarget)}>
            <i style={{ "--c": p.iconColor } as CSSProperties}>{p.letter}</i>
            <span><b>{p.name}</b><small>{p.summary}</small></span>
            <Icon name="chevron" />
          </button>
        ))}
      </div>
    </>
  );
}

export function SkillsView() {
  const [open, setOpen] = useState<string | null>(skillCards[0].title);
  return (
    <>
      <div className="m-head">
        <span>⭐ My Expertise</span>
        <h3>Ski<em>lls</em></h3>
        <p>Tap a card to see more</p>
      </div>
      <ul className="m-skills m-anim">
        {skillCards.map((card, index) => {
          const isOpen = open === card.title;
          const all = [...card.items, ...(card.more ?? [])];
          return (
            <li key={card.title} className={card.icon} style={{ "--tone": card.color, "--k": index } as CSSProperties}>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : card.title)}>
                <i aria-hidden="true">{skillIcons[card.icon]}</i>
                <span><b>{card.title}</b><small>{all.length} {card.title === "Certifications" ? "earned" : "skills"}</small></span>
                <em><Icon name="chevron" /></em>
              </button>
              <div className={isOpen ? "body open" : "body"} inert={!isOpen}>
                <section>
                  <p>{card.text}</p>
                  <ul>{all.map((item, n) => <li key={item} style={{ "--n": n } as CSSProperties}>{item}</li>)}</ul>
                </section>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function ExperienceView() {
  const [open, setOpen] = useState<string | null>(timeline[0].title);
  return (
    <>
      <div className="m-head">
        <span>🚀 My Journey</span>
        <h3>Experi<em>ence</em></h3>
        <p>Tap a card to see more</p>
      </div>
      <ol className="m-skills m-jobs">
        {timeline.map((job) => {
          const isOpen = open === job.title;
          return (
            <li key={job.title} style={{ "--tone": job.color } as CSSProperties}>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : job.title)}>
                <i aria-hidden="true"><Icon name={job.icon} /></i>
                <span><b>{job.title}</b><small>{job.meta}</small></span>
                <em><Icon name="chevron" /></em>
              </button>
              {isOpen && (
                <div>
                  {job.text && <p>{job.text}</p>}
                  <ul>{job.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}

export function ProfileView() {
  return (
    <>
      <div className="cover" />
      <div className="who">
        <img src={PHOTO} alt={NAME} />
        <h3>{NAME}</h3>
        <p>{ROLE}</p>
        <span className="badge">Based in Hyderabad</span>
      </div>
      <div className="app-body">
        <div className="rounds">
          <a href={`mailto:${EMAIL}`}><i><Icon name="mail" /></i>Email</a>
          <a href={PHONE_LINK}><i><Icon name="call" /></i>Call</a>
          <a href={LINKEDIN} target="_blank" rel="noopener"><i><Icon name="linkedin" /></i>LinkedIn</a>
          <a href={RESUME} target="_blank" rel="noopener"><i><Icon name="doc" /></i>Resume</a>
        </div>
        <ul className="stats">
          <li><b>{projects.length}</b>Projects</li>
          <li><b>1+</b>Years experience</li>
          <li><b>2025</b>Graduate</li>
        </ul>
        <div className="box">
          <h4>About</h4>
          <p>I'm a Java full stack developer at HCLTech, with nearly a year of experience building and improving web applications with Java, Spring Boot, REST APIs and React.</p>
          <p>My work covers backend development, API integration, debugging, testing and code reviews in an Agile team, with SQL databases and AWS alongside.</p>
          <p>Before that I studied Information Technology at Malla Reddy University, and built a Hospital Management System with Java and MySQL.</p>
          <p>I speak English and Telugu, and some Hindi.</p>
        </div>
        <div className="box">
          <h4>Contact</h4>
          <p>{EMAIL}<br />{PHONE}<br />linkedin.com/in/ramaiah-sanjeev-2795742b6</p>
        </div>
        <a className="hire-btn" href={`mailto:${EMAIL}`}>Hire me</a>
      </div>
    </>
  );
}
