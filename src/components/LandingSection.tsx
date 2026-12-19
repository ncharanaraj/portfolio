import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import profile from "../images/profile.jpg";
import ResumeLink from "./ResumeLink";
import ProfileLinks from "./ProfileLinks";
import "./Introduction.css";

export default function LandingSection() {
  return (
    <section className="intro" aria-labelledby="hero-title">
      <div className="page-shell intro-grid">
        <div className="hero-copy">
          <p className="availability">
            Open to front-end developer opportunities
          </p>
          <div>
            <p className="greeting">Hello, I’m</p>
            <h1 id="hero-title">
              Charanaraj N<span>.</span>
            </h1>
            <p className="role">Front-End Developer</p>
            <p className="stack">React / Angular / TypeScript</p>
          </div>
          <p className="summary">
            I turn complex requirements into intuitive web experiences using
            React, Angular and TypeScript. I also build full-stack applications
            with Node.js, Express and MongoDB.
          </p>
          <div className="hero-actions">
            <a href="#projects-section">
              Explore My Work{" "}
              <FontAwesomeIcon icon={faArrowDown} />
            </a>
            <ResumeLink />
          </div>
          <ProfileLinks labeled />
        </div>
        <figure className="portrait">
          <img
            src={profile}
            width="800"
            height="800"
            alt="Charanaraj N"
            fetchPriority="high"
          />
          <figcaption>
            <span>Fig 00. Portrait</span>
            <span>React // Angular</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
