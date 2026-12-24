// Vite bundles the source for the browser. The SSG CLI and Markdown generator
// load the same modules directly in Node, outside Vite's import transforms.
const sources = import.meta.env
  ? import.meta.glob<string>('./**/examples/*.tsx', {
      eager: true,
      query: '?raw',
      import: 'default',
    })
  : undefined;

export function exampleSource(path: string) {
  const source = sources
    ? sources[path]
    : process
        .getBuiltinModule('node:fs')
        .readFileSync(new URL(path, import.meta.url), 'utf8');
  return source.trim();
}

export const cartExample = `import { createSPA } from '@askrjs/askr/boot';
import { createRouteRegistry, route } from '@askrjs/askr/router';
import '@askrjs/themes/default';
${exampleSource('./examples/cart-counter.tsx')}

const registry = createRouteRegistry(() => route('/', CartCounter));
await createSPA({ root: '#app', registry });`;
