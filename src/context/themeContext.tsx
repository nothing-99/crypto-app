import { createContext, ReactNode, useState } from "react";

export const themeContext = createContext<{
  currentTheme: string;
  onToggle: () => void;
}>({
  currentTheme: "dark",
  onToggle: () => {},
});

export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
  const [currentTheme, setCurrentTheme] = useState("dark");

  const onToggle = () =>
    setCurrentTheme((prevState) => {
      if (prevState === "light") return "dark";
      return "light";
    });

  const ctx = {
    currentTheme,
    onToggle,
  };
  return <themeContext.Provider value={ctx}>{children}</themeContext.Provider>;
};
