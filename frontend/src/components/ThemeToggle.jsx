import { useEffect, useState } from "react";

const storageKey = "sportify-theme";

function getInitialTheme() {
    if (typeof window === "undefined") {
        return "light";
    }
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === "dark" || savedTheme === "light") {
        return savedTheme;
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle() {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        window.localStorage.setItem(storageKey, theme);
    }, [theme]);

    const isDark = theme === "dark";

    return (
        <button
            className="theme-toggle"
            type="button"
            aria-label={isDark ? "Chuyển sang ban ngày" : "Chuyển sang ban đêm"}
            title={isDark ? "Ban ngày" : "Ban đêm"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
        >
            <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
        </button>
    );
}
