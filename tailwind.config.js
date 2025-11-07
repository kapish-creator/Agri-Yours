module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: {
          DEFAULT: "#2D5016", // deep-forest-green
          50: "#F0F4ED", // light-forest-green
          100: "#D9E5CC", // forest-green-100
          200: "#B8D199", // forest-green-200
          300: "#97BD66", // forest-green-300
          400: "#76A933", // forest-green-400
          500: "#559500", // forest-green-500
          600: "#447A00", // forest-green-600
          700: "#336000", // forest-green-700
          800: "#2D5016", // deep-forest-green
          900: "#1F3610", // darkest-forest-green
        },
        // Secondary Colors
        secondary: {
          DEFAULT: "#8B4513", // rich-earth-brown
          50: "#F7F3F0", // light-earth-brown
          100: "#E8DDD4", // earth-brown-100
          200: "#D1BBA9", // earth-brown-200
          300: "#BA997E", // earth-brown-300
          400: "#A37753", // earth-brown-400
          500: "#8B4513", // rich-earth-brown
          600: "#7A3D11", // earth-brown-600
          700: "#69350F", // earth-brown-700
          800: "#582D0D", // earth-brown-800
          900: "#47250B", // darkest-earth-brown
        },
        // Accent Colors
        accent: {
          DEFAULT: "#FF8C42", // warm-harvest-orange
          50: "#FFF7F2", // light-harvest-orange
          100: "#FFEAD9", // harvest-orange-100
          200: "#FFD5B3", // harvest-orange-200
          300: "#FFC08D", // harvest-orange-300
          400: "#FFAB67", // harvest-orange-400
          500: "#FF8C42", // warm-harvest-orange
          600: "#E67A3B", // harvest-orange-600
          700: "#CC6834", // harvest-orange-700
          800: "#B3562D", // harvest-orange-800
          900: "#994426", // darkest-harvest-orange
        },
        // Background Colors
        background: "#FEFEFE", // clean-canvas
        surface: "#F8F9FA", // subtle-container
        // Text Colors
        text: {
          primary: "#1A1A1A", // strong-readability
          secondary: "#6B7280", // clear-hierarchy
        },
        // Status Colors
        success: {
          DEFAULT: "#059669", // natural-green
          50: "#ECFDF5", // light-success-green
          100: "#D1FAE5", // success-green-100
          200: "#A7F3D0", // success-green-200
          300: "#6EE7B7", // success-green-300
          400: "#34D399", // success-green-400
          500: "#10B981", // success-green-500
          600: "#059669", // natural-green
          700: "#047857", // success-green-700
          800: "#065F46", // success-green-800
          900: "#064E3B", // darkest-success-green
        },
        warning: {
          DEFAULT: "#D97706", // gentle-amber
          50: "#FFFBEB", // light-warning-amber
          100: "#FEF3C7", // warning-amber-100
          200: "#FDE68A", // warning-amber-200
          300: "#FCD34D", // warning-amber-300
          400: "#FBBF24", // warning-amber-400
          500: "#F59E0B", // warning-amber-500
          600: "#D97706", // gentle-amber
          700: "#B45309", // warning-amber-700
          800: "#92400E", // warning-amber-800
          900: "#78350F", // darkest-warning-amber
        },
        error: {
          DEFAULT: "#DC2626", // clear-red
          50: "#FEF2F2", // light-error-red
          100: "#FEE2E2", // error-red-100
          200: "#FECACA", // error-red-200
          300: "#FCA5A5", // error-red-300
          400: "#F87171", // error-red-400
          500: "#EF4444", // error-red-500
          600: "#DC2626", // clear-red
          700: "#B91C1C", // error-red-700
          800: "#991B1B", // error-red-800
          900: "#7F1D1D", // darkest-error-red
        },
        // Border Colors
        border: {
          light: "#E5E7EB", // light-gray-border
          medium: "#D1D5DB", // medium-gray-border
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '3.75rem',
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'product': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        'sm': '0.125rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}