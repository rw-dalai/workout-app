import {useEffect, useState} from "react";

export type Token = {
  name: string,
  value: string,
}

// Diese Variablen bringt die Library mit, die App verwendet sie nicht
const UNUSED_PREFIXES = ["--chart-", "--sidebar"];

// Liest die Namen aller Variablen, die in index.css im Block :root stehen
function readRootVariableNames(): string[] {
  const names = new Set<string>();

  // Tailwind teilt den Block beim Übersetzen auf, darum zählen auch die Regeln, die in :root verschachtelt sind
  function collect(rule: CSSRule) {
    const {style, cssRules} = rule as Partial<CSSStyleRule>;
    for (const property of style ?? []) {
      if (property.startsWith("--")) {
        names.add(property);
      }
    }
    for (const nestedRule of cssRules ?? []) {
      collect(nestedRule);
    }
  }

  for (const sheet of document.styleSheets) {
    // Nur das Theme der App nennt --background, die Oberfläche von Storybook zählt nicht dazu
    if (sheet.ownerNode?.textContent?.includes("--background:")) {
      for (const rule of sheet.cssRules) {
        if (rule instanceof CSSStyleRule && rule.selectorText === ":root") {
          collect(rule);
        }
      }
    }
  }
  return [...names].filter(name => !UNUSED_PREFIXES.some(prefix => name.startsWith(prefix)));
}

function readTokens(names: string[]): Token[] {
  const style = getComputedStyle(document.documentElement);
  return names.map(name => ({name, value: style.getPropertyValue(name).trim()}));
}

/** Die Variablen der App mit ihrem Wert im gerade gewählten Theme, ohne names alle aus dem Block :root */
export function useThemeTokens(names?: string[]): Token[] {
  const [tokens, setTokens] = useState<Token[]>([]);
  const wanted = names?.join(" ");

  useEffect(() => {
    function update() {
      setTokens(readTokens(wanted ? wanted.split(" ") : readRootVariableNames()));
    }
    update();

    // Der Schalter hell und dunkel ändert die Klasse am html Element
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ["class"]});
    return () => observer.disconnect();
  }, [wanted]);

  return tokens;
}
