import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { experience, type Experience } from "../data/experience";
import ResumeLink from "./ResumeLink";
import "./ExperienceSection.css";

function Entry({ item, index }: { item: Experience; index: number }) {
  const [expanded, setExpanded] = useState(
    () =>
      index < 3 && Boolean(window.matchMedia?.("(min-width: 64rem)").matches),
  );
  const latest = index === 0;
  const id = "role-" + index;
  const heading = (
    <>
      <span>{item.role}</span>
      {!latest && <FontAwesomeIcon icon={faChevronDown} />}
    </>
  );
  return (
    <li className="career-entry">
      <div className="career-date">
        {latest && <span>Most recent</span>}
        <p>{item.period}</p>
        <p>{item.location}</p>
      </div>
      <div>
        <h3>
          {latest ? (
            heading
          ) : (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={id}
              onClick={() => setExpanded(!expanded)}
            >
              {heading}
            </button>
          )}
        </h3>
        <p className="organization">{item.organization}</p>
        <div id={id} hidden={!latest && !expanded}>
          <ul className="career-highlights">
            {item.highlights.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          {item.skills.length > 0 && (
            <ul className="career-skills" aria-label="Technologies">
              {item.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" tabIndex={-1}>
      <div className="page-shell">
        <p className="section-label">[02 // Experience]</p>
        <div className="career-heading">
          <h2 id="experience-title">Professional Journey.</h2>
          <ResumeLink />
        </div>
        <ol className="career-list">
          {experience.map((item, index) => (
            <Entry key={item.organization} item={item} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
