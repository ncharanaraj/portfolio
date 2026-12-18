import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function ResumeLink() {
  return (
    <a
      className="resume-link"
      href="mailto:ncharanaraj@gmail.com?subject=Resume%20request"
    >
      <FontAwesomeIcon icon={faEnvelope} /> Request résumé
    </a>
  );
}
