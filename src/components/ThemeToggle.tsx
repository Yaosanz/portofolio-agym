"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

import styles from "./ThemeToggle.module.scss";

type Theme = "light" | "dark";

const STORAGE_KEY = "sandy-portfolio-theme";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);

    const syncSystemTheme = (event: MediaQueryListEvent) => {
      if (localStorage.getItem(STORAGE_KEY)) return;
      const nextTheme = event.matches ? "light" : "dark";
      applyTheme(nextTheme);
      setTheme(nextTheme);
    };

    media.addEventListener("change", syncSystemTheme);
    return () => media.removeEventListener("change", syncSystemTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
  };

  const nextLabel = theme === "dark" ? "Aktifkan light mode" : "Aktifkan dark mode";

  return (
    <button
      className={styles.toggle}
      type="button"
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={nextLabel}
    >
      <span className={styles.icon} aria-hidden="true">
        {theme === "dark" ? <Sun strokeWidth={1.8} /> : <Moon strokeWidth={1.8} />}
      </span>
      <span className={styles.label}>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}
