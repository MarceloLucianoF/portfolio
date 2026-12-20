import { useEffect } from "react";

// Marca cada [data-reveal] com .is-in quando entra na tela, uma vez.
// Os filhos sobem em sequência (atraso por --d, definido aqui).
export function useReveal() {
  useEffect(() => {
    const nodes = [...document.querySelectorAll("[data-reveal]")];
    nodes.forEach((n) => [...n.children].forEach((c, i) => c.style.setProperty("--d", String(Math.min(i, 6)))));
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}
