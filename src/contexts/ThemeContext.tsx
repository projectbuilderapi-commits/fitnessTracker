import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type Theme =
  | "dark"
  | "purple"
  | "blue"
  | "green"
  | "light";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext =
  createContext<ThemeContextType | null>(
    null
  );

export const ThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [theme, setTheme] =
    useState<Theme>(
      (localStorage.getItem(
        "theme"
      ) as Theme) || "dark"
    );

  useEffect(() => {
    localStorage.setItem(
      "theme",
      theme
    );

    document.documentElement.setAttribute(
      "data-theme",
      theme
    );
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context =
    useContext(ThemeContext);

  if (!context)
    throw new Error(
      "ThemeContext missing"
    );

  return context;
};