// Each theme is a set of CSS variables. GlobalStyles puts them on :root and
// every component uses var(--...), so both modes cover the whole site.

export const darkTheme = {
  name: "dark",
  vars: {
    "color-scheme": "dark",
    "--bg": "#0a0e27",
    "--bg-alt": "#16213e",
    "--bg-mid": "#1a1a2e",
    "--bg-deep": "#0f3460",
    "--nav-rgb": "10, 14, 39",
    "--card-rgb": "30, 41, 59",
    "--input-rgb": "15, 23, 42",
    "--text": "#f1f5f9",
    "--text-2": "#cbd5e1",
    "--text-3": "#94a3b8",
    "--text-4": "#8b9ab0",
    "--accent-text": "#a78bfa",
    "--success": "#10b981",
    "--error": "#f87171",
    "--cursor-blend": "difference",
  },
};

export const lightTheme = {
  name: "light",
  vars: {
    "color-scheme": "light",
    "--bg": "#ffffff",
    "--bg-alt": "#eef2ff",
    "--bg-mid": "#f5f3ff",
    "--bg-deep": "#e0e7ff",
    "--nav-rgb": "255, 255, 255",
    "--card-rgb": "255, 255, 255",
    "--input-rgb": "248, 250, 252",
    "--text": "#1e293b",
    "--text-2": "#475569",
    "--text-3": "#526077",
    "--text-4": "#64748b",
    "--accent-text": "#6d28d9",
    "--success": "#047857",
    "--error": "#b91c1c",
    "--cursor-blend": "normal",
  },
};
