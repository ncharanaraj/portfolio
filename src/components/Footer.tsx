import ProfileLinks from "./ProfileLinks";
export default function Footer({
  reset,
  followsSystem,
}: {
  reset: () => void;
  followsSystem: boolean;
}) {
  return (
    <footer className="site-footer">
      <div className="page-shell">
        <p className="brand">
          <span aria-hidden="true">
            CN<span>.</span>
          </span>{" "}
          © {new Date().getFullYear()} Charanaraj N
        </p>
        <ProfileLinks />
        <button
          type="button"
          className="theme-control"
          onClick={reset}
          disabled={followsSystem}
        >
          {followsSystem ? "System theme" : "Use system theme"}
        </button>
        <a href="#top">Back to Top ↑</a>
      </div>
    </footer>
  );
}
