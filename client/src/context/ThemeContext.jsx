import { createContext, useContext, useEffect, useMemo, useState } from "react";

const THEME_KEY = "laptomania-theme";
const ThemeContext = createContext();

const getInitialTheme = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(THEME_KEY) || "dark";
  }
  return "dark";
};

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
    }),
    [theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

const useTheme = () => useContext(ThemeContext);

export { ThemeProvider, useTheme };
