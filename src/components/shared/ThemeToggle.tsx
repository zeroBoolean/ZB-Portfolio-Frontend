"use client";

import { useEffect, useState } from "react";

type Mode = "light" | "dark";

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("light");

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as Mode | null) ?? "light";
    setMode(saved);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  return (
    <button
      type="button"
      onClick={() => setMode(mode === "light" ? "dark" : "light")}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3 py-2 text-sm text-slate-700 shadow-sm hover:bg-white
                 dark:border-white/15 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
      aria-label="Toggle theme"
    >
      <span className="h-2 w-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600" />
      <span className="min-w-[44px] text-left">
        {mode === "light" ? "Light" : "Dark"}
      </span>
    </button>
  );
}
