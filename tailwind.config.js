/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: Points Tailwind directly to your modular files
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}" 
  ],
  theme: {
    extend: {
      // You can inject custom neon hardware system themes here later
      colors: {
        cyberBlack: "#020617",
        neonCyan: "#00e5ff",
        neonFuchsia: "#ff4fd8",
      }
    },
  },
  plugins: [],
}
