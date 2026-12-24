import { apiManifest, type ApiEntrypointDefinition } from './api-manifest';
import { apiRoute } from './api-route';
import { apiSymbolSets, type ApiSymbolDefinition } from './api-snapshot';

const byImport = new Map(apiManifest.map((entry) => [entry.importName, entry]));

function symbolLink(entry: ApiEntrypointDefinition, name: string) {
  const symbol = apiSymbolSets[entry.symbolSet]?.find(
    (item) => item.name === name
  );
  return symbol ? `${apiRoute(entry)}#${symbol.anchor}` : undefined;
}

function resolveReference(entry: ApiEntrypointDefinition, name: string) {
  const local = symbolLink(entry, name);
  if (local) return local;

  // A package can re-export a symbol from several subpaths. Prefer its root.
  const root = byImport.get(entry.packageName);
  const fromRoot = root && symbolLink(root, name);
  if (fromRoot) return fromRoot;
  const matches = apiManifest.flatMap((other) => {
    if (other.packageName !== entry.packageName) return [];
    const target = symbolLink(other, name);
    return target ? [target] : [];
  });
  return matches.length === 1 ? matches[0] : undefined;
}

/** Convert JSDoc references into the inline Markdown shared by HTML and text exports. */
export function apiProse(text: string, importName: string, origin = '') {
  if (!text.includes('{@link')) return text;
  const entry = byImport.get(importName);
  return text.replaceAll(/\{@link\s+([\w$.]+)\s*\}/gu, (_, label: string) => {
    const name = label.split('.')[0]!;
    const target = entry && resolveReference(entry, name);
    if (!entry || !target) return `\`${label}\``;
    const href =
      !origin && target.startsWith(`${apiRoute(entry)}#`)
        ? target.slice(target.indexOf('#'))
        : origin + target;
    return `[${label}](${href})`;
  });
}

// The interface declaration already includes its fields. Only show a second
// row when the field also has a description.
export function apiMembers(symbol: ApiSymbolDefinition) {
  const members = symbol.members ?? [];
  return symbol.signature.startsWith('interface ')
    ? members.filter((member) => member.summary)
    : members;
}
