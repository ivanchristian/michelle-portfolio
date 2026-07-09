"use client";

import { useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const themeEventName = "michelle-theme-change";

function getThemeSnapshot(): Theme {
  return window.localStorage.getItem("michelle-theme") === "dark"
    ? "dark"
    : "light";
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function subscribeToThemeChange(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(themeEventName, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(themeEventName, callback);
  };
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToThemeChange,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    document.body.dataset.theme = nextTheme;
    window.localStorage.setItem("michelle-theme", nextTheme);
    window.dispatchEvent(new Event(themeEventName));
  };

  return (
    <button
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      onClick={toggleTheme}
      className="theme-toggle theme-card theme-primary-text flex cursor-pointer items-center gap-1.5 rounded-full border border-[#5B2333]/25 bg-white/60 px-3 py-2 text-xs font-semibold text-[#5B2333] transition hover:border-[#5B2333] hover:bg-[#5B2333] hover:text-white sm:gap-2 sm:px-4 sm:text-sm"
    >
      <span className="theme-toggle-icon grid size-4 place-items-center text-[13px] leading-none">
        {theme === "dark" ? "☀" : "☾"}
      </span>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}
