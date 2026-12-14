import { NAME, RESUME } from "../data/profile";
import Phone from "./Phone";

export default function Hero() {
  return (
    <header className="hero">
      <nav>
        <b>{NAME}</b>
        <div>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a href={RESUME} target="_blank" rel="noopener">Resume</a>
        </div>
      </nav>

      <div className="two">
        <div>
          <h1>Don't read my portfolio.<br />Use it.</h1>
          <p className="lead">I'm Sanjeev, a Java full stack developer. Use this phone like any app to see what I've built.</p>
          <p className="actions">
            <a className="btn main" href="#contact">Hire me</a>
            <a className="btn" href={RESUME} target="_blank" rel="noopener">View resume</a>
          </p>
        </div>
        <Phone />
      </div>
    </header>
  );
}
