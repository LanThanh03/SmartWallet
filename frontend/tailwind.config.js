/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#2563EB", 
        secondary: "#3B82F6",
        accent: "#FF8C42", 
        "background-light": "#F0F4F8", 
        "background-dark": "#0F172A",
        "card-light": "#FFFFFF",
        "card-dark": "#1E293B",
        "text-light": "#1E293B",
        "text-dark": "#F1F5F9",
        "subtext-light": "#64748B",
        "subtext-dark": "#94A3B8",
        "sidebar": "#F1F5F9", 
        "sidebar-active": "#E2E8F0",
        "sidebar-text": "#334155",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        '3xl': "1.5rem", 
        '4xl': "2rem", 
        '5xl': "2.5rem",
        'blob': "40% 60% 70% 30% / 40% 50% 60% 50%",
      },
      boxShadow: {
        'soft': '0 4px 20px -5px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 25px rgba(37, 99, 235, 0.25)',
        'floating': '0 25px 50px -12px rgba(37, 99, 235, 0.4)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'floating-card': '0 20px 40px -5px rgba(0, 0, 0, 0.1), 0 10px 20px -5px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
}

