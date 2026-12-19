import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

export default function ResumeLink() {
  return (
    <a
      className="resume-link"
      href="/Charanaraj_N_Frontend_Developer.pdf"
      download
    >
      <FontAwesomeIcon icon={faDownload} /> Download résumé
    </a>
  );
}
