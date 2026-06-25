/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                sportify: {
                    navy: "#0f172a",
                    blue: "#2563eb",
                    sky: "#0ea5e9",
                    teal: "#0f766e",
                    mint: "#10b981",
                    surface: "#f8fafc",
                },
            },
            fontFamily: {
                sans: ["Space Grotesk", "Segoe UI", "sans-serif"],
                display: ["Space Grotesk", "Segoe UI", "sans-serif"],
            },
            boxShadow: {
                soft: "0 18px 45px rgba(15, 23, 42, 0.1)",
                elevated: "0 28px 80px rgba(15, 23, 42, 0.16)",
            },
        },
    },
    plugins: [],
};
