import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import ProfileLinks from "./ProfileLinks";
import "./Closing.css";

const email = "ncharanaraj@gmail.com";
export default function ContactMeSection() {
  const [message, setMessage] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied.");
    } catch {
      setMessage("Copy unavailable. Select the address to copy it manually.");
    }
  }
  return (
    <section
      id="contactme-section"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="contact"
    >
      <div className="page-shell">
        <p className="section-label">[06 // Contact]</p>
        <h2 id="contact-title">
          Let’s Build Something Together<span>.</span>
        </h2>
        <p className="closing-copy">
          I’m based in Bengaluru, India and open to front-end roles working with
          React, Angular and TypeScript.
        </p>
        <div className="email-row">
          <a href={"mailto:" + email}>{email}</a>
          <button type="button" className="theme-control" onClick={copyEmail}>
            <FontAwesomeIcon icon={faCopy} /> Copy Email
          </button>
        </div>
        <p role="status">{message}</p>
        <div className="contact-actions">
          <ProfileLinks labeled socialOnly />
          <div className="hero-actions">
            <a href={"mailto:" + email}>Get In Touch ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
