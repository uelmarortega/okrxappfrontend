import { defineStore } from "pinia"
import { ref, watchEffect } from "vue"

export const useThemeStore = defineStore("theme", () => {
  const theme = ref(localStorage.getItem("theme") || "light"); // default light for now

  function setTheme(newTheme: string) {
    theme.value = newTheme;
    localStorage.setItem("theme", newTheme);
    updateTheme();
  }

  function updateTheme() {
    if (theme.value === "dark") {
      document.documentElement.classList.add("dark");
    } else if (theme.value === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      // Auto mode: Follow system preference
      localStorage.removeItem("theme");
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
        theme.value = 'dark'
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }

  watchEffect(() => updateTheme()); // Apply theme on change

  return {
    theme,
    setTheme
  }
});