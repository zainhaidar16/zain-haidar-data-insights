import { useEffect, useState } from "react";
import { ChevronDown, Monitor, Moon, Sun } from "lucide-react";

const key = "zain-rare-theme";
type Mode = "light" | "dark" | "system";
function readMode(): Mode {
  try {
    const saved = localStorage.getItem(key);
    if (saved === "dark" || saved === "light") return saved;
  } catch { /* Storage is optional. */ }
  return "system";
}

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("system");
  useEffect(() => {
    const sync = () => {
      const current = readMode();
      window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: current }));
      setMode(current);
    };
    setMode((document.documentElement.dataset.mode as Mode) || readMode());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const Icon = mode === "dark" ? Moon : mode === "light" ? Sun : Monitor;
  return (
    <label className="theme-picker">
      <Icon aria-hidden="true" size={17} />
      <select aria-label="Color theme" value={mode} onChange={event => {
        const next = event.target.value as Mode;
        window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: next }));
        setMode(next);
        try { localStorage.setItem(key, next); } catch { /* Retain the session selection. */ }
      }}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
      <ChevronDown aria-hidden="true" size={14} />
    </label>
  );
}
