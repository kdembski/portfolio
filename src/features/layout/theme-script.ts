// Runs in <head> before paint: saved choice, else system preference. Avoids a flash of the wrong theme.
export const themeScript = `document.documentElement.classList.toggle("dark",localStorage.theme==="dark"||(!("theme" in localStorage)&&matchMedia("(prefers-color-scheme: dark)").matches))`;
