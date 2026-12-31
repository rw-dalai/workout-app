import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "./design-system/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-themes"
  ],
  "framework": "@storybook/react-vite",
  // Schaltet die Liste „Get started" in der Seitenleiste und im Menü ab
  "features": {
    "sidebarOnboardingChecklist": false,
    "menuOnboardingChecklist": false
  },
  // Reihenfolge der Gruppen in der Seitenleiste
  "storySorts": [
    { "order": ["Design System", ["Colors", "Typography", "Spacing and Radius"], "Atoms", "Molecules", "Organisms"] }
  ]
});
