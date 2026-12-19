import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faMedium,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const profiles = [
  { label: "GitHub", icon: faGithub, url: "https://github.com/ncharanaraj" },
  {
    label: "LinkedIn",
    icon: faLinkedin,
    url: "https://www.linkedin.com/in/ncharanaraj/",
  },
  { label: "Medium", icon: faMedium, url: "https://medium.com/@ncharanaraj" },
  { label: "Email", icon: faEnvelope, url: "mailto:ncharanaraj@gmail.com" },
];

export default function ProfileLinks({
  labeled = false,
  socialOnly = false,
}: {
  labeled?: boolean;
  socialOnly?: boolean;
}) {
  return (
    <div className="profile-links">
      {profiles
        .filter(
          ({ label }) =>
            (!labeled || label !== "Medium") &&
            (!socialOnly || label !== "Email"),
        )
        .map(({ label, icon, url }) => (
          <a href={url} key={label} aria-label={label} title={label}>
            <FontAwesomeIcon icon={icon} />
            {labeled && label}
          </a>
        ))}
    </div>
  );
}
