import { useEffect, useState } from "react";

type Mode = "light" | "dark";

export function useThemeMode() {
  const [mode, setMode] = useState<Mode>("light");

  // load saved mode (client only)
  useEffect(() => {
    const saved = (localStorage.getItem("theme") as Mode | null) ?? null;
    const next = saved ?? "light";
    setMode(next);
  }, []);

  // apply to <html> and persist
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  return { mode, setMode };
}
