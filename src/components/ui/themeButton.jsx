import "../../styles/ui.css";
import { IoSunny } from "react-icons/io5";
import { IoIosMoon } from "react-icons/io";
import { useEffect } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";

export function ThemeButton() {
  //   const isDarkMode =
  //     window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  const [dark, setDark] = useLocalStorage("dark-mode", false);

  useEffect(() => {
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        setDark(e.matches);
      });
  }, []);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  function toggle() {
    setDark(!dark);
  }

  return (
    <button className="theme-button" onClick={toggle}>
      {dark ? <IoSunny /> : <IoIosMoon />}
    </button>
  );
}
