import React from "react";
import useDarkMode from "../../hooks/useDarkMode";
import { BsSun, BsMoon } from "react-icons/bs";

export default function ThemeToggle() {
  const [theme, setTheme] = useDarkMode();

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="p-2 rounded-full border shadow bg-white dark:bg-slate-800 transition"
    >
      {theme === "light" ? (
        <BsMoon className="text-slate-700" />
      ) : (
        <BsSun className="text-yellow-300" />
      )}
    </button>
  );
}
