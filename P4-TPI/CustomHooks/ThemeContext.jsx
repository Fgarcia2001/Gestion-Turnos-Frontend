import { createContext, useContext, useEffect, useRef, useState } from "react";
import BlackoutModal from "../src/Components/Shared/BlackoutModal";

const ThemeContext = createContext(null);

// Easter egg del ThemeToggle: mas de RAPID_CLICKS clicks dentro de
// RAPID_WINDOW_MS muestra un modal de "apagon" durante BLACKOUT_SECONDS.
const RAPID_CLICKS = 20;
const RAPID_WINDOW_MS = 5000;
const BLACKOUT_SECONDS = 15;

const STORAGE_KEY = "theme";

const getInitialTheme = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // localStorage no disponible (modo privado, etc.): cae al default.
  }
  return "light";
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);
  const [blackoutSecondsLeft, setBlackoutSecondsLeft] = useState(0);
  const clickTimesRef = useRef([]);
  const blackout = blackoutSecondsLeft > 0;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignorar: el tema sigue funcionando para esta sesion, solo no persiste.
    }
  }, [theme]);

  useEffect(() => {
    if (!blackout) return undefined;
    const id = setInterval(() => setBlackoutSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [blackout]);

  const toggleTheme = () => {
    if (blackout) return;

    // Easter egg: demasiados clicks seguidos "cortan la luz".
    const now = Date.now();
    clickTimesRef.current = [
      ...clickTimesRef.current.filter((t) => now - t < RAPID_WINDOW_MS),
      now,
    ];
    if (clickTimesRef.current.length > RAPID_CLICKS) {
      clickTimesRef.current = [];
      setBlackoutSecondsLeft(BLACKOUT_SECONDS);
      return;
    }

    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      <BlackoutModal secondsLeft={blackoutSecondsLeft} />
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
};
