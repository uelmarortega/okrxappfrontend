import colors from './src/theme/colors'

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
    "node_modules/flowbite-vue/**/*.{js,jsx,ts,tsx}",
    "node_modules/flowbite/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4D11F6", // #4D11F6 (eg: text-primary)
        secondary: "#4d11f62e",
        light: "#f3f4f7",
        info: "#4D11F6",
        success: "#34D188",
        warning: "#FFA953",
        danger: "#FF4E66",
        gray: {
          50: "#F9FAFC",
          100: "#F3F4F7",
          200: "#E8E9EE",
          300: "#D8DBE2",
          400: "#BDC1CC",
          500: "#9CA0B1",
          600: "#787E95",
          700: "#535A78",
          800: "#2F385B",
          900: "#0B153E",
        },
        green: colors.green,
        black: {
          400: "#9ca3af",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
        
        // We added this shades to override flowbite default color
        blue: {
          DEFAULT: '#4D11F6', // #4D11F6 (eg: text-primary)
          50: '#E6E8FF',
          100: '#CACDFE',
          200: '#ABAFF5',
          300: '#7A81E9',
          400: '#5A55EB',
          500: '#4D11F6',
          600: '#3E11D8',
          700: '#2F10B1',
          800: '#1F0782',
          900: '#160754',
          950: '#0E0230',
        },
      },
      fontFamily: {
        sans: ["Matter", "Inter"],
      },
      fontWeight: {
        normal: "400",
        semibold: "500",
        bold: "700",
      },
      fontSize: {
        xs: "10px",
        sm: "12px",
        base: "13px",
        md: "16px",
        lg: "18px",
        xl: "21px",
        "2xl": "24px",
      },
      screens: {
        sm: "640px", // Small screens (e.g. smartphones)
        md: "768px", // Medium screens (e.g. tablets)
        lg: "1024px", // Large screens (e.g. laptops)
        xl: "1280px", // Extra large screens (e.g. desktops)
        "2xl": "1536px", // 2x Extra large screens (e.g. large desktops)
        "wide": "1850px", // Wide screens (1850px and above)
        "3xl": "1920px", // 3x Extra large screens
        "4xl": "2260px", // 4x Extra large screens
        smMinMax: { min: '640px', max: '767px' },  // Small screens (640px - 767px)
        mdMinMax: { min: '768px', max: '1023px' }, // Medium screens (768px - 1023px)
        lgMinMax: { min: '1024px', max: '1279px' }, // Large screens (1024px - 1279px)
        xlMinMax: { min: '1280px', max: '1535px' }, // Extra large screens (1280px - 1535px)
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "100%", // add required value here
          },
        },
      },
      animation: {
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [
    require('flowbite/plugin'),
    require('@tailwindcss/typography')
  ],
  darkMode: 'class'
}

