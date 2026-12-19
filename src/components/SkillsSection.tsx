import { useSyncExternalStore } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { primarySkills, skillGroups } from "../data/skills";
import "./SkillsSection.css";

const wide = window.matchMedia?.("(min-width: 48rem)");
function subscribe(update: () => void) {
  wide?.addEventListener("change", update);
  return () => wide?.removeEventListener("change", update);
}
const isWide = () => wide?.matches ?? false;

export default function SkillsSection() {
  const expanded = useSyncExternalStore(subscribe, isWide);
  return (
    <section
      className="expertise"
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-title"
    >
      <div className="page-shell">
        <p className="section-label">[04 // Expertise]</p>
        <h2 id="skills-title">Technical Skills.</h2>
        <h3 className="skill-label">01 / Primary expertise</h3>
        <ul className="primary-skills">
          {primarySkills.map(({ name, icon }) => (
            <li key={name}>
              {icon ? (
                <FontAwesomeIcon icon={icon} aria-hidden="true" />
              ) : (
                <span className="ts-mark" aria-hidden="true">
                  TS
                </span>
              )}
              {name}
            </li>
          ))}
        </ul>
        <div className="skill-groups">
          {skillGroups.map(({ name, items }, index) => (
            <details key={name} open={expanded}>
              <summary className="skill-label">
                0{index + 2} / {name} ({items.length})
                <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" />
              </summary>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
