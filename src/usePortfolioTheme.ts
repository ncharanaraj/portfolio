import { useEffect, useLayoutEffect, useMemo, useState } from "react";

type Mode = "light" | "dark";
const key = "portfolio-theme";
const query = "(prefers-color-scheme: dark)";

function readPreference(): Mode | null {
  try {
    const value = localStorage.getItem(key);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function usePortfolioTheme() {
  const [preference, setPreference] = useState(readPreference);
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.(query).matches ?? false,
  );
  const mode = preference ?? (systemDark ? "dark" : "light");

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  useEffect(() => {
    const media = window.matchMedia?.(query);
    const syncSystem = () => setSystemDark(media?.matches ?? false);
    const syncTabs = (event: StorageEvent) => {
      if (event.key === key || event.key === null)
        setPreference(readPreference());
    };
    syncSystem();
    media?.addEventListener("change", syncSystem);
    window.addEventListener("storage", syncTabs);
    return () => {
      media?.removeEventListener("change", syncSystem);
      window.removeEventListener("storage", syncTabs);
    };
  }, []);

  function choose(value: Mode | null) {
    setPreference(value);
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      // Keep the in-memory choice when browser storage is unavailable.
    }
  }

  // Chakra must follow the resolved mode without persisting a second preference.
  const manager = useMemo(
    () => ({
      type: "localStorage" as const,
      get: () => mode,
      set: () => {},
    }),
    [mode],
  );

  return {
    mode,
    manager,
    followsSystem: preference === null,
    toggle: () => choose(mode === "dark" ? "light" : "dark"),
    reset: () => choose(null),
  };
}
