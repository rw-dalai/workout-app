// Diese Schalter stehen in der Tabelle auf false, damit man sie umstellen kann, im Aufruf braucht man sie nicht
const OFF_SWITCHES = /\s+(?:disabled|isPending|isPreviousDisabled|isNextDisabled)=\{false\}/g;
const EMPTY_TEXTS = /\s+\w+=""/g;

function dedent(code: string, spaces: number) {
  return code.replace(new RegExp(`^ {${spaces}}`, 'gm'), '');
}

// Behält nur die Importe, deren Namen im Aufruf vorkommen
function keepUsedImports(imports: string, call: string) {
  return imports.replace(/^import \{ (.*) \} from (.*)\n?/gm, (_line, names: string, source: string) => {
    const used = names.split(', ').filter((name) => new RegExp(`\\b${name}\\b`).test(call));
    return used.length > 0 ? `import { ${used.join(', ')} } from ${source}\n` : '';
  });
}

/** Macht aus dem Code einer Story den Aufruf zum Kopieren: Importe und JSX, ohne die Hülle und die Helfer der Story */
export function toCopyableCall(code: string) {
  const start = code.search(/const \w+ = \(\) => /);
  if (start === -1) {
    return code;
  }

  const call = code.slice(start)
    .replace(/^const \w+ = \(\) => \(\n([\s\S]*?)\n\);\s*$/, (_match, jsx: string) => dedent(jsx, 2))
    .replace(/^const \w+ = \(\) => ([\s\S]*);\s*$/, '$1')
    .replaceAll('fn()', '() => {}')
    .replace(OFF_SWITCHES, '')
    .replace(EMPTY_TEXTS, '')
    // Ein Fragment um alle children ist in der Story nötig, im Aufruf nicht
    .replace(/>\n {2}<>\n([\s\S]*)\n {2}<\/>\n<\//, (_match, children: string) => `>\n${dedent(children, 2)}\n</`);

  const imports = keepUsedImports(code.slice(0, start), call).trim();
  return imports ? `${imports}\n\n${call}` : call;
}
