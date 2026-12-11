/* ========================================
   GLOBAL THEME SYSTEM
======================================== */

(() => {
    const STORAGE_KEY = "portfolio-theme";
    const DEFAULT_THEME = "light";

    function getSavedTheme() {
        try {
            return localStorage.getItem(STORAGE_KEY) || DEFAULT_THEME;
        } catch {
            return DEFAULT_THEME;
        }
    }

    function applyTheme(theme) {
        const selectedTheme = theme === "dark" ? "dark" : "light";

        document.documentElement.setAttribute(
            "data-theme",
            selectedTheme
        );

        document.documentElement.style.colorScheme = selectedTheme;

        try {
            localStorage.setItem(STORAGE_KEY, selectedTheme);
        } catch {
            // Storage may be unavailable.
        }

        updateThemeButton(selectedTheme);
    }

    function updateThemeButton(theme) {
        const button = document.getElementById("themeToggle");

        if (!button) return;

        button.textContent = theme === "dark" ? "☀" : "☾";

        button.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );

        button.setAttribute("aria-pressed", theme === "dark");
    }

    // Apply saved theme immediately.
    applyTheme(getSavedTheme());

    document.addEventListener("DOMContentLoaded", () => {
        const button = document.getElementById("themeToggle");

        if (!button) return;

        updateThemeButton(getSavedTheme());

        button.addEventListener("click", () => {
            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            applyTheme(currentTheme === "dark" ? "light" : "dark");
        });
    });

    // Public API
    window.PortfolioTheme = {
        get: getSavedTheme,
        set: applyTheme,
        toggle: () => {
            const current =
                document.documentElement.getAttribute("data-theme");

            applyTheme(current === "dark" ? "light" : "dark");
        }
    };
})();