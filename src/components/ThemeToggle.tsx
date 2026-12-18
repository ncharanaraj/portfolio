import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

export type ToggleProps = { mode: "light" | "dark"; toggle: () => void };

export default function ThemeToggle({ mode, toggle }: ToggleProps) {
  const dark = mode === "dark";
  const label = dark ? "Light" : "Dark";
  return (
    <button
      type="button"
      className="theme-control"
      onClick={toggle}
      title={"Switch to " + label.toLowerCase() + " mode"}
      aria-label="Dark mode"
      aria-pressed={dark}
    >
      <FontAwesomeIcon icon={dark ? faSun : faMoon} aria-hidden="true" />
      <span aria-hidden="true" className="hidden md:inline">
        {label}
      </span>
    </button>
  );
}
