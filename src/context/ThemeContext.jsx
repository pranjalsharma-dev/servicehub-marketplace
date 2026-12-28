import { createContext, useContext, useEffect, useState } from "react";
import { themes, validTheme } from "./themes";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    validTheme(document.documentElement.dataset.theme)
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("servicehub-theme", theme);
    } catch {
      // Storage may be unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const sync = (event) => {
      if (event.key === "servicehub-theme") {
        setTheme(validTheme(event.newValue));
      }
    };

    window.addEventListener("storage", sync);

    return () => window.removeEventListener("storage", sync);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function ThemeSwitcher({ expanded = false }) {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div
      className={`sh-themes${expanded ? " is-expanded" : ""}`}
      role="group"
      aria-label="Website appearance"
    >
      {expanded && <h3>Website Appearance</h3>}

      {themes.map((item) => (
        <button
          key={item.id}
          type="button"
          title={item.name}
          aria-label={item.name}
          aria-pressed={theme === item.id}
          onClick={() => setTheme(item.id)}
        >
          <span style={{ background: item.color }}>
            {theme === item.id ? "✓" : ""}
          </span>

          {expanded && item.name}
        </button>
      ))}
    </div>
  );
}