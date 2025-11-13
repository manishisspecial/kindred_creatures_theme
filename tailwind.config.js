/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Core
        'primary-teal': '#009688',
        'accent-magenta': '#C2185B',
        'support-yellow': '#FBC02D',
        'neutral-cream': '#FAF5EF',
        'text-dark-gray': '#333333',
        
        // Extended Neutrals
        'light-gray': '#EAEAEA',
        'medium-gray': '#777777',
        'off-white': '#FFFFFF',
        
        // Functional Colors
        'success-green': '#4CAF50',
        'warning-amber': '#FFC107',
        'error-red': '#F44336',
        'info-blue': '#2196F3',
        
        // Button States
        'primary-hover': '#00796B',
        'accent-hover': '#AD1457',
        'outline-hover': '#E0F2F1',
        'disabled-bg': '#E0E0E0',
        'disabled-text': '#9E9E9E',
        
        // Text Colors
        'body-text': '#444444',
        'muted-text': '#777777',
        'link-text': '#009688',
        'cta-text': '#C2185B',
      },
    },
  },
  plugins: [],
}

