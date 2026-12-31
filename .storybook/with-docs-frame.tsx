import type { Decorator } from '@storybook/react-vite';
import { DocsFrame } from './DocsFrame';

// Wirkt nur auf der Seite Docs und nur bei Stories mit parameters.frame, zum Beispiel {width: 390, height: 640}
export const withDocsFrame: Decorator = (renderStory, context) => {
  const story = renderStory();
  const frame = context.parameters.frame as { width?: number, height: number } | undefined;

  if (!frame || context.viewMode !== 'docs') {
    return story;
  }
  return <DocsFrame storyId={context.id} theme={context.globals.theme || 'light'} args={context.args} {...frame}/>;
};
