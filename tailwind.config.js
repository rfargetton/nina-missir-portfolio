/**
 * Tailwind ← design system Nina Missir.
 * Les valeurs vivent dans src/assets/css/tokens.css (variables CSS, réglages mobile compris) ;
 * ce fichier ne fait qu'exposer les tokens « finaux » en classes utilitaires.
 * L'échelle space-N du design system (N × 4px) est déjà celle de Tailwind : p-5 = space-5.
 *
 * @type {import('tailwindcss').Config}
 */
const v = (name) => `var(--${name})`;

module.exports = {
  content: ["./src/**/*.{md,njk,html,js}"],
  theme: {
    extend: {
      colors: {
        // Rôles
        surface: v("surface"),
        "surface-alt": v("surface-alt"),
        "surface-raised": v("surface-raised"),
        "surface-muted": v("surface-muted"),
        panel: v("panel"),
        "on-panel": v("on-panel"),
        "on-panel-muted": v("on-panel-muted"),
        ink: v("ink"),
        "ink-muted": v("ink-muted"),
        line: v("line"),
        "line-on-panel": v("line-on-panel"),
        accent: v("accent"),
        "focus-ring": v("focus-ring"),
        // Marque et nuancier
        ivory: v("ivory"),
        gold: v("gold"),
        indigo: {
          50: v("indigo-50"),
          100: v("indigo-100"),
          200: v("indigo-200"),
          300: v("indigo-300"),
          400: v("indigo-400"),
          500: v("indigo-500"),
          600: v("indigo-600"),
          700: v("indigo-700"),
          800: v("indigo-800"),
          900: v("indigo-900"),
          950: v("indigo-950"),
        },

        // Anciennes couleurs, encore utilisées par les pages pas encore migrées
        primary: "#5C7A6B",
        secondary: "#C4674A",
        cream: "#F7F3EE",
        sand: "#E8DDD0",
        moss: "#8FA88B",
        bark: "#3D2E28",
      },

      // Mise en page : px-layout-gutter, py-section-spacing, gap-stack-gap…
      spacing: {
        "layout-margin": v("layout-margin"),
        "panel-inset": v("panel-inset"),
        "panel-padding": v("panel-padding"),
        "layout-gutter": v("layout-gutter"),
        "section-spacing": v("section-spacing"),
        "stack-gap": v("stack-gap"),
        "grid-gap": v("grid-gap"),
        "card-padding": v("card-padding"),
      },
      maxWidth: {
        content: v("content-width"),
      },

      // rounded-field, rounded-card, rounded-panel, rounded-pill
      borderRadius: {
        field: v("radius-sm"),
        card: v("radius-md"),
        panel: v("radius-lg"),
        pill: v("radius-pill"),
      },

      fontFamily: {
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        serif: ["Alegreya", "Georgia", "serif"],
      },

      // Styles de texte du design system : text-hero, text-h2, text-body-lg…
      // Les titres se réduisent avec clamp() sur petit écran.
      fontSize: {
        hero: ["clamp(64px, 11vw, var(--fs-hero))", { lineHeight: "0.9", letterSpacing: "-0.02em", fontWeight: "500" }],
        h2: ["clamp(38px, 5vw, var(--fs-h2))", { lineHeight: "1.02", letterSpacing: "-0.01em", fontWeight: "500" }],
        h3: [v("fs-h3"), { lineHeight: "1.2", fontWeight: "700" }],
        wordmark: [v("fs-wordmark"), { lineHeight: "1", letterSpacing: "-0.02em", fontWeight: "900" }],
        quote: ["clamp(21px, 2vw, 26px)", { lineHeight: "1.35" }],
        question: [v("fs-question"), { lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "500" }],
        "body-lg": [v("fs-body-lg"), { lineHeight: "1.55", letterSpacing: "-0.01em" }],
        body: [v("fs-body"), { lineHeight: "1.6" }],
        label: [v("fs-label"), { lineHeight: "1.2", fontWeight: "500" }],
        eyebrow: [v("fs-eyebrow"), { lineHeight: "1.3", letterSpacing: "0.14em", fontWeight: "500" }],
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")],
};
