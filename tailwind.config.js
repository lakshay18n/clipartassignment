module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./screens/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1", // Indigo-500
        secondary: "#ec4899", // Pink-500
        accent: "#8b5cf6", // Violet-500
        background: "#f8fafc", // Slate-50
        card: "#ffffff",
        text: "#1e293b", // Slate-800
        muted: "#64748b", // Slate-500
      },
    },
  },
  plugins: [],
}
