import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faCertificate,
} from "@fortawesome/free-solid-svg-icons";
import { education, certifications } from "../data/credentials";

export default function CredentialsSection() {
  return (
    <section
      className="credentials"
      id="credentials"
      aria-labelledby="credentials-title"
    >
      <div className="page-shell">
        <p className="section-label">[05 // Credentials]</p>
        <h2 id="credentials-title">Education &amp; Certifications.</h2>
        <div className="credential-grid">
          <div>
            <h3 className="skill-label">
              <FontAwesomeIcon icon={faGraduationCap} /> Education
            </h3>
            <h4>{education.degree}</h4>
            <p>{education.field}</p>
            <p>{education.institution}</p>
            <p className="date-line">{education.period}</p>
          </div>
          <div>
            <h3 className="skill-label">
              <FontAwesomeIcon icon={faCertificate} /> Certifications
            </h3>
            {certifications.map((cert) => (
              <article key={cert.url}>
                <h4>{cert.name}</h4>
                <p>
                  {cert.issuer} · Issued {cert.issued}
                </p>
                <a
                  href={cert.url}
                  aria-label={"View " + cert.name + " credential on Coursera"}
                >
                  View credential on Coursera <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
