import { useArgs } from 'storybook/preview-api';
import type { Decorator } from '@storybook/react-vite';

// Übernimmt in der Story die Rolle des Aufrufers: meldet der Baustein einen neuen Wert, kommt er als Prop zurück
export function withControlledArg(valueArg: string, callbackArg: string): Decorator {
  return (renderStory, context) => {
    const [, updateArgs] = useArgs();
    return renderStory({
      args: { ...context.args, [callbackArg]: (value: unknown) => updateArgs({ [valueArg]: value }) },
    });
  };
}
