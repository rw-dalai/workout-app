import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonThemes, { withThemeByClassName } from '@storybook/addon-themes';
// Die CSS Datei der App bringt Farben, Abstände und Schrift nach Storybook
import '../src/index.css';
import { toCopyableCall } from './copyable-call';
import { withDocsFrame } from './with-docs-frame';
import './preview.css';

const preview = definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes()],
  // Jeder Baustein bekommt von selbst eine Seite Docs
  tags: ['autodocs'],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    docs: {
      source: { transform: toCopyableCall },
      controls: { sort: 'requiredFirst' },
    },
    viewport: {
      options: {
        phone: { name: 'Handy 390', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
      },
    },
  },
  decorators: [
    withDocsFrame,
    // Der Schalter hell und dunkel oben in der Leiste, hell ist die Voreinstellung
    withThemeByClassName({ themes: { light: '', dark: 'dark' }, defaultTheme: 'light' }),
  ],
});

export default preview;
