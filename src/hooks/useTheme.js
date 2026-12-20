import { useCallback, useEffect, useState } from "react";

// Guarda a escolha do visitante. Sem escolha salva, segue o tema do sistema.
// O index.html aplica a classe antes da primeira pintura, então não há flash.
export const THEME_KEY = "tema";

const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function readSaved() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === "dark" || v === "light" ? v : null;
  } catch {
    return null;
  }
}

function apply(theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b0e14" : "#f6f7f9");
}

export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );

  useEffect(() => {
    // Ativa a transição de cor só depois da primeira pintura.
    const id = requestAnimationFrame(() => document.documentElement.classList.add("theme-ready"));
    const mq = media();
    const onChange = (e) => {
      if (readSaved()) return;
      const next = e.matches ? "dark" : "light";
      apply(next);
      setTheme(next);
    };
    mq.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const toggle = useCallback(() => {
    setTheme((cur) => {
      const next = cur === "dark" ? "light" : "dark";
      apply(next);
      try {
        // Se a escolha coincide com o sistema, volta a seguir o sistema.
        if ((next === "dark") === media().matches) localStorage.removeItem(THEME_KEY);
        else localStorage.setItem(THEME_KEY, next);
      } catch {
        /* navegação privada: só não persiste */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
