// src/components/ThemeToggle.jsx
import React, { useEffect, useState } from "react";

const STORAGE_KEY = "edt_theme";
const THEME_CHANGE_EVENT = "edt:theme-changed";

function applyThemeClass(theme) {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || null;
    } catch {
      return null;
    }
  });

  // On mount: decide initial theme (saved -> system -> light)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        applyThemeClass(saved);
        setTheme(saved);
        console.log("[ThemeToggle] applied saved theme:", saved);
        return;
      }

      // prefer system if not saved
      const prefersDark = window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initial = prefersDark ? "dark" : "light";
      applyThemeClass(initial);
      setTheme(initial);
      console.log("[ThemeToggle] no saved theme — using system:", initial);
    } catch (err) {
      console.error("[ThemeToggle] error reading theme:", err);
    }
  }, []);

  // Listen for external theme changes (so other code can dispatch)
  useEffect(() => {
    const handler = (e) => {
      const newTheme = (e && e.detail && e.detail.theme) || null;
      if (newTheme) {
        applyThemeClass(newTheme);
        setTheme(newTheme);
        console.log("[ThemeToggle] got external theme event:", newTheme);
      }
    };
    window.addEventListener(THEME_CHANGE_EVENT, handler);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, handler);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      console.warn("[ThemeToggle] could not write localStorage", e);
    }
    applyThemeClass(next);
    setTheme(next);

    // Emit event so other parts (if present) can sync
    try {
      window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail: { theme: next } }));
    } catch (e) {
      // older browsers fallback
      console.warn("[ThemeToggle] could not dispatch event", e);
    }

    console.log("[ThemeToggle] toggled to:", next);
  };

  return (
    <button
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={toggleTheme}
      className="p-2 rounded-md hover:opacity-80 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2"
    >
      {theme === "dark" ? (
        <span aria-hidden="true">🌙</span>
      ) : (
        <span aria-hidden="true">☀️</span>
      )}
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
