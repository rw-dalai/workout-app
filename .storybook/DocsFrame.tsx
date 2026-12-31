import { useEffect, useRef } from 'react';

type DocsFrameProps = {
  storyId: string,
  theme: string,
  args: Record<string, unknown>,
  width?: number,
  height: number,
};

type StoryChannel = {
  emit: (event: string, payload: unknown) => void,
  once: (event: string, listener: () => void) => void,
};

const SIMPLE_TYPES = ['string', 'number', 'boolean'];

function getChannel(frame: HTMLIFrameElement | null): StoryChannel | undefined {
  return (frame?.contentWindow as (Window & { __STORYBOOK_ADDONS_CHANNEL__?: StoryChannel }) | null | undefined)?.__STORYBOOK_ADDONS_CHANNEL__;
}

function sendArgs(frame: HTMLIFrameElement | null, storyId: string, simpleArgs: string) {
  getChannel(frame)?.emit('updateStoryArgs', { storyId, updatedArgs: JSON.parse(simpleArgs) });
}

// Zeigt die Story in einem eigenen Fenster mit fester Breite: nur dort greifen md: und die Portale von Dialogen
export function DocsFrame({ storyId, theme, args, width, height }: DocsFrameProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const isReadyRef = useRef(false);
  // Nur einfache Werte gehen in das Fenster, Funktionen und Elemente hat die Story dort selbst
  const simpleArgs = JSON.stringify(Object.fromEntries(Object.entries(args).filter(([, value]) => SIMPLE_TYPES.includes(typeof value))));
  const simpleArgsRef = useRef(simpleArgs);

  // Stellt man in der Tabelle eine Prop um, geht der neue Wert in das Fenster
  useEffect(() => {
    simpleArgsRef.current = simpleArgs;
    if (isReadyRef.current) {
      sendArgs(frameRef.current, storyId, simpleArgs);
    }
  }, [storyId, simpleArgs]);

  function handleLoad() {
    isReadyRef.current = false;
    getChannel(frameRef.current)?.once('storyRendered', () => {
      isReadyRef.current = true;
      sendArgs(frameRef.current, storyId, simpleArgsRef.current);
    });
  }

  return (
    <iframe
      ref={frameRef}
      title={storyId}
      src={`iframe.html?id=${storyId}&viewMode=story&globals=theme:${theme}`}
      onLoad={handleLoad}
      style={{ display: 'block', width: width ?? '100%', maxWidth: '100%', height, margin: '0 auto', border: '1px solid var(--border)' }}/>
  );
}
