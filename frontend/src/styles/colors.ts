/**
 * Coastal Breeze - Design System
 * Professional blog application with coastal, clean aesthetic
 *
 * Primary: Sky Blue (#87CEEB) - Friendly, welcoming, primary interactions
 * Secondary: Steel Blue (#4682B4) - Strong, professional, accents & hover states
 * Neutral: Slate Gray (#708090) - Text, borders, secondary elements
 * Background: Floral White (#FFFAF0) - Warm, clean background
 */

export const CoastalBreeze = {
  // Primary Colors
  primary: {
    light: "#87CEEB", // Sky Blue - main CTA, primary buttons
    main: "#5B9FBD", // Darker sky blue for text links
    dark: "#4682B4", // Steel Blue - strong emphasis
    darker: "#36668B", // Deep steel for hover states
  },

  // Secondary/Accent
  secondary: {
    main: "#4682B4", // Steel Blue
    light: "#5B9FBD", // Lighter steel
    dark: "#36668B", // Darker steel
  },

  // Neutral - Text & Borders
  neutral: {
    lightest: "#F8FAFC", // Almost white
    light: "#FFFAF0", // Floral White - backgrounds
    lighter: "#E2E8F0", // Light gray borders
    main: "#708090", // Slate Gray - body text
    dark: "#475569", // Dark slate - headings
    darker: "#1E293B", // Very dark - strong text
  },

  // Semantic Colors
  semantic: {
    success: "#10B981", // Green - positive, confirm
    warning: "#F59E0B", // Amber - caution
    error: "#EF4444", // Red - destructive, error
    info: "#3B82F6", // Blue - informational
  },

  // Grays for subtle elements
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },

  // Background & Surface
  background: {
    primary: "#FFFAF0", // Floral White
    secondary: "#F8FAFC",
    tertiary: "#F1F5F9",
    inverse: "#1E293B",
  },

  // Text Colors
  text: {
    primary: "#1E293B", // Slate 900 - main text
    secondary: "#475569", // Slate 600 - secondary text
    muted: "#94A3B8", // Slate 400 - muted text
    light: "#CBD5E1", // Slate 300 - light text on dark
    inverse: "#F1F5F9", // Light text on dark background
  },

  // Borders
  border: {
    light: "#E2E8F0", // Light borders
    main: "#CBD5E1", // Standard borders
    dark: "#94A3B8", // Dark borders for emphasis
  },

  // Shadows
  shadow: {
    sm: "0 1px 2px 0 rgba(135, 206, 235, 0.05)",
    md: "0 4px 6px -1px rgba(70, 130, 180, 0.1)",
    lg: "0 10px 15px -3px rgba(70, 130, 180, 0.15)",
    xl: "0 20px 25px -5px rgba(70, 130, 180, 0.2)",
  },
} as const

// Tailwind CSS class mapping
export const colorUtilities = {
  // Primary button styles
  buttonPrimary:
    "bg-[#87CEEB] hover:bg-[#5B9FBD] text-[#1E293B] font-semibold rounded-lg transition-colors duration-200",

  // Secondary button styles
  buttonSecondary:
    "bg-white border-2 border-[#4682B4] hover:bg-[#F8FAFC] text-[#4682B4] font-semibold rounded-lg transition-colors duration-200",

  // Danger button
  buttonDanger:
    "bg-[#EF4444] hover:bg-[#DC2626] text-white font-semibold rounded-lg transition-colors duration-200",

  // Card/Surface
  card: "bg-white border border-[#E2E8F0] rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200",

  // Input fields
  input:
    "border border-[#CBD5E1] bg-[#FFFAF0] text-[#1E293B] placeholder-[#94A3B8] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#87CEEB] focus:border-transparent",

  // Badge
  badge:
    "inline-block px-3 py-1 bg-[#87CEEB] bg-opacity-20 text-[#4682B4] rounded-full text-sm font-medium",

  // Link hover
  linkHover:
    "text-[#4682B4] hover:text-[#5B9FBD] transition-colors duration-150",

  // Text hierarchy
  heading1: "text-4xl font-bold text-[#1E293B] leading-tight",
  heading2: "text-3xl font-bold text-[#1E293B] leading-tight",
  heading3: "text-2xl font-semibold text-[#1E293B]",
  bodyLarge: "text-lg text-[#475569] leading-relaxed",
  bodyRegular: "text-base text-[#475569] leading-relaxed",
  bodySmall: "text-sm text-[#708090] leading-relaxed",
  muted: "text-[#94A3B8] text-sm",
}
