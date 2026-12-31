import { apiManifest } from './api-manifest';
import { apiMembers, apiProse } from './api-prose';
import { apiRoute } from './api-route';
import { apiSymbolSets } from './api-snapshot';
import { docsCatalog, docsSections } from './catalog';
import { cliSnapshot } from './cli-snapshot';
import { componentPropReferences } from './component-props';
import { resolveHeadingBodies } from './heading-bodies';
import { upgradeGuidance } from './release-notes';
import type { DocsPageDefinition } from './types';
import { buildUsageGuide, routeExampleFor } from './usage-guide';

const siteUrl = 'https://askrjs.com';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/** Escape HTML-like prose while preserving inline Markdown code spans. */
export function markdownProse(value: string): string {
  let result = '';
  let offset = 0;
  for (const match of value.matchAll(/(`+)([\s\S]*?)\1/gu)) {
    const index = match.index ?? 0;
    result += escapeHtml(value.slice(offset, index));
    result += match[0];
    offset = index + match[0].length;
  }
  return result + escapeHtml(value.slice(offset));
}

function codeFence(code: string, language: string): string {
  const longestFence = Math.max(
    0,
    ...[...code.matchAll(/`+/gu)].map((match) => match[0].length)
  );
  const fence = '`'.repeat(Math.max(3, longestFence + 1));
  return `${fence}${language}\n${code}\n${fence}`;
}

function exampleLanguage(code: string): string {
  return /^(?:npm|npx|cd|rg)\b/mu.test(code) ? 'sh' : 'tsx';
}

export function docsMarkdownPath(route: `/docs${string}`): string {
  return `${route.slice(1)}/index.md`;
}

export function docsMarkdownUrl(route: `/docs${string}`): string {
  return `${siteUrl}${route}/index.md`;
}

function pageHeader(page: DocsPageDefinition): string[] {
  const canonical = `${siteUrl}${page.route}`;
  const packages = page.packages
    .map((item) => item.importPath ?? item.name)
    .join(', ');
  return [
    `# ${markdownProse(page.title)}`,
    '',
    `> ${markdownProse(page.description)}`,
    '',
    `Source: [${canonical}](${canonical})`,
    '',
    `Status: ${page.status}. Packages: ${packages}.`,
    '',
    '**Published packages are authoritative.** Examples may lag behind a published contract. When guidance differs, verify the exports and TypeScript declarations in your installed package, then file an issue.',
  ];
}

function componentPropsMarkdown(page: DocsPageDefinition): string[] {
  const references = componentPropReferences(page);
  if (references.length === 0) return [];
  return [
    '',
    '## Published props',
    '',
    'Generated from the TypeScript declarations shipped by the installed package.',
    ...references.flatMap((reference) => [
      '',
      `### \`${reference.name}\``,
      '',
      `Import from \`${reference.importName}\`.`,
      '',
      ...reference.members.map((member) => {
        const description = member.summary
          ? ` — ${markdownProse(apiProse(member.summary, reference.importName, siteUrl))}`
          : '';
        const defaultValue = member.tags?.default?.join(' ');
        const defaultText = defaultValue
          ? ` Default: \`${defaultValue}\`.`
          : '';
        return `- \`${member.signature}\`${description}${defaultText}`;
      }),
    ]),
  ];
}

function apiPageMarkdown(page: DocsPageDefinition): string {
  const entrypoint = apiManifest.find(
    (candidate) => apiRoute(candidate) === page.route
  );
  if (!entrypoint) {
    throw new Error(`Missing API entrypoint for ${page.route}`);
  }
  const symbols = apiSymbolSets[entrypoint.symbolSet] ?? [];
  const lines = [
    ...pageHeader(page),
    '',
    '## Exports',
    '',
    `This entrypoint publishes ${symbols.length} exports from the declarations shipped by ${entrypoint.packageName}.`,
  ];
  for (const symbol of symbols) {
    lines.push(
      '',
      `### \`${symbol.name}\``,
      '',
      codeFence(symbol.signature, 'ts')
    );
    if (symbol.summary)
      lines.push('', apiProse(symbol.summary, entrypoint.importName, siteUrl));
    if (symbol.remarks)
      lines.push('', apiProse(symbol.remarks, entrypoint.importName, siteUrl));
    for (const example of symbol.tags?.example ?? [])
      lines.push('', codeFence(example, exampleLanguage(example)));
    for (const member of apiMembers(symbol))
      lines.push(
        '',
        `- \`${member.name}\`: ${apiProse(member.summary || member.signature, entrypoint.importName, siteUrl)}`
      );
  }
  lines.push(...pagination(page));
  return `${lines.join('\n')}\n`;
}

function sectionLinks(page: DocsPageDefinition): string[] {
  const section = docsSections.find(
    (candidate) => candidate.landingRoute === page.route
  );
  if (!section) return [];
  const pages = section.pages.filter((candidate) => candidate !== page);
  if (pages.length === 0) return [];
  return [
    '',
    '## In this section',
    '',
    ...pages.map(
      (candidate) =>
        `- [${markdownProse(candidate.title)}](${docsMarkdownUrl(candidate.route)}): ${markdownProse(candidate.description)}`
    ),
  ];
}

function specialPageContent(page: DocsPageDefinition): string[] {
  if (page.route === '/docs/getting-started/overview') {
    return [
      '',
      '## Documentation sections',
      '',
      ...docsSections.map(
        (section) =>
          `- [${markdownProse(section.label)}](${docsMarkdownUrl(section.landingRoute)})`
      ),
      '',
      '## Upgrade guidance',
      '',
      ...upgradeGuidance.flatMap((note) => [
        `### ${markdownProse(note.title)}`,
        '',
        `_${markdownProse(note.when)}_`,
        '',
        markdownProse(note.summary),
        '',
      ]),
    ];
  }
  if (page.route === '/docs/tooling/cli-overview') {
    return [
      '',
      '## Published commands',
      '',
      'Run `askr <command> --help` for the options available in your installed CLI.',
      '',
      ...cliSnapshot.commands.map((command) => `- \`askr ${command} --help\``),
    ];
  }
  if (page.route === '/docs/reference/api') {
    return [
      '',
      '## API entrypoints',
      '',
      ...docsCatalog
        .filter((candidate) => candidate.navSection === 'Generated API')
        .map(
          (candidate) =>
            `- [${markdownProse(candidate.title)}](${docsMarkdownUrl(candidate.route)}): ${markdownProse(candidate.description)}`
        ),
    ];
  }
  if (page.route === '/docs/integrations/lucide-gallery') {
    const entrypoint = apiManifest.find(
      (candidate) =>
        candidate.packageName === '@askrjs/lucide' && candidate.subpath === '.'
    );
    if (!entrypoint) throw new Error('Missing @askrjs/lucide API entrypoint');
    const icons = (apiSymbolSets[entrypoint.symbolSet] ?? [])
      .map((symbol) => symbol.name)
      .filter((name) => name.endsWith('Icon'));
    return [
      '',
      '## Published icon components',
      '',
      codeFence(icons.join('\n'), 'text'),
    ];
  }
  return [];
}

function pagination(page: DocsPageDefinition): string[] {
  const links = [
    page.previous ? `[Previous](${docsMarkdownUrl(page.previous)})` : undefined,
    page.next ? `[Next](${docsMarkdownUrl(page.next)})` : undefined,
  ].filter((link): link is string => Boolean(link));
  return links.length > 0
    ? ['', '## Documentation navigation', '', links.join(' | ')]
    : [];
}

export function renderDocsPageMarkdown(page: DocsPageDefinition): string {
  if (page.navSection === 'Generated API') return apiPageMarkdown(page);

  const lines = pageHeader(page);
  const guide = buildUsageGuide(page, routeExampleFor(page.route));
  if (guide) {
    lines.push('', '## Example', '');
    if (guide.intro) lines.push(markdownProse(guide.intro), '');
    if (guide.themed) {
      for (const example of guide.themed) {
        lines.push(
          `### ${example.title}`,
          '',
          codeFence(example.code, 'tsx'),
          ''
        );
      }
    } else {
      lines.push(codeFence(guide.code, exampleLanguage(guide.code)));
    }
  }

  lines.push(...componentPropsMarkdown(page));

  for (const heading of resolveHeadingBodies(page)) {
    lines.push(
      '',
      `## ${markdownProse(heading.title)}`,
      '',
      markdownProse(heading.body)
    );
    if (heading.code) lines.push('', codeFence(heading.code, 'tsx'));
  }

  lines.push(
    ...sectionLinks(page),
    ...specialPageContent(page),
    ...pagination(page)
  );
  return `${lines.join('\n')}\n`;
}

export function renderLlmsFull(): string {
  const pages = docsCatalog.map((page) => renderDocsPageMarkdown(page));
  const contents = docsCatalog.map(
    (page) =>
      `- [${markdownProse(page.title)}](${docsMarkdownUrl(page.route)}): ${markdownProse(page.description)}`
  );
  return [
    '# Askr Documentation Corpus',
    '',
    '> Complete, generated documentation for the Askr full-stack TypeScript framework.',
    '',
    'For a curated index, see [llms.txt](https://askrjs.com/llms.txt).',
    '',
    '## Contents',
    '',
    ...contents,
    '',
    '---',
    '',
    ...pages.flatMap((page, index) =>
      index === pages.length - 1
        ? [page.trimEnd()]
        : [page.trimEnd(), '', '---', '']
    ),
    '',
  ].join('\n');
}

export function llmDocsArtifacts(): ReadonlyMap<string, string> {
  const artifacts = new Map<string, string>([
    ['llms-full.txt', renderLlmsFull()],
    ...docsCatalog.map(
      (page) =>
        [docsMarkdownPath(page.route), renderDocsPageMarkdown(page)] as const
    ),
  ]);
  // Preserve the original Markdown URL without duplicating the page in search.
  const overview = artifacts.get('docs/getting-started/overview/index.md');
  if (overview) artifacts.set('docs/index.md', overview);
  return artifacts;
}
