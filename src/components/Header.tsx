import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBars,
  faEnvelope,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import ProfileLinks from "./ProfileLinks";
import ThemeToggle, { type ToggleProps } from "./ThemeToggle";
import "./Header.css";

const sections = [
  { id: "top", label: "Home" },
  { id: "projects-section", label: "Projects" },
  { id: "contactme-section", label: "Contact" },
];

function ResumeLink() {
  return (
    <a
      className="resume-link"
      href="mailto:ncharanaraj@gmail.com?subject=Resume%20request"
    >
      <FontAwesomeIcon icon={faEnvelope} /> Request résumé
    </a>
  );
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#top" onClick={onClick}>
      <span aria-hidden="true">
        CN<span>.</span>
      </span>{" "}
      Charanaraj N
    </a>
  );
}

export default function Header(props: ToggleProps) {
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia?.("(min-width: 64rem)");
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const fraction =
        max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
      if (progress.current)
        progress.current.style.transform = "scaleX(" + fraction + ")";
      if (fraction === 0) return setActive("top");
      let current = "top";
      for (const { id } of sections) {
        const target = document.getElementById(id);
        if (
          target &&
          target.getBoundingClientRect().top <=
            Math.max(96, window.innerHeight * 0.35)
        )
          current = id;
      }
      setActive(fraction === 1 ? sections[sections.length - 1].id : current);
    }
    function resize() {
      if (desktop?.matches && dialog.current?.open) dialog.current.close();
      update();
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
      observer?.disconnect();
    };
  }, []);

  function close() {
    dialog.current?.close();
  }
  function navigation(mobile = false) {
    return (
      <nav
        aria-label={mobile ? "Mobile" : "Primary"}
        className={mobile ? "menu-links" : "desktop-links"}
      >
        {sections.map(({ id, label }, index) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={mobile ? close : undefined}
          >
            {mobile && <span aria-hidden="true">0{index + 1} /</span>}
            {label}
            {mobile && <FontAwesomeIcon icon={faArrowRight} />}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <header className="site-header">
      <div className="header-row page-shell">
        <Brand />
        {navigation()}
        <div className="header-actions">
          <ThemeToggle {...props} />
          <ResumeLink />
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-haspopup="dialog"
            className="menu-button"
            onClick={() => {
              dialog.current?.showModal();
              dialog.current
                ?.querySelector<HTMLButtonElement>(".menu-button")
                ?.focus();
              setOpen(true);
            }}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>
      </div>
      <div ref={progress} className="reading-progress" aria-hidden="true" />
      <dialog
        ref={dialog}
        id="mobile-menu"
        aria-label="Navigation menu"
        onClose={() => setOpen(false)}
      >
        <div className="menu-content page-shell">
          <div className="header-row">
            <Brand onClick={close} />
            <div className="header-actions">
              <ThemeToggle {...props} />
              <button
                type="button"
                aria-label="Close navigation menu"
                className="menu-button"
                onClick={close}
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>
          </div>
          <div className="menu-index">
            <p>[Navigation // Index]</p>
            {navigation(true)}
          </div>
          <div className="menu-footer">
            <ResumeLink />
            <ProfileLinks />
            <p>Open to front-end developer opportunities</p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
