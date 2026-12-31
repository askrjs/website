import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vite-plus/test';
import { docsCatalog } from '../src/pages/docs/catalog';
import {
  docsMarkdownPath,
  renderDocsPageMarkdown,
  renderLlmsFull,
} from '../src/pages/docs/markdown';
import { routeMetadata } from '../src/pages/_routes';
import { legacyRedirects } from '../src/pages/marketing/redirects';

interface StaticMetadata {
  readonly totalRoutes: number;
  readonly successful: number;
  readonly failed: number;
}

const root = process.cwd();
const dist = resolve(root, 'dist');

describe('generated output', () => {
  it('should publish the LLM documentation index at the site root', () => {
    const llms = readFileSync(resolve(dist, 'llms.txt'), 'utf8');

    expect(llms).toMatch(/^# Askr\n\n> /u);
    expect(llms).toContain('https://askrjs.com/docs/getting-started/index.md');
    expect(llms).toContain('https://askrjs.com/docs/reference/index.md');
    expect(llms).toContain('https://askrjs.com/llms-full.txt');
    expect(llms).toContain('https://github.com/askrjs/askr');

    const full = readFileSync(resolve(dist, 'llms-full.txt'), 'utf8');
    expect(full).toMatch(/^# Askr Documentation Corpus\n\n> /u);
    expect(full).toBe(renderLlmsFull());
    const markdownFiles = readdirSync(resolve(dist, 'docs'), {
      recursive: true,
    })
      .map(String)
      .filter((file) => file.endsWith('index.md'));
    expect(markdownFiles).toHaveLength(docsCatalog.length + 1);
    expect(readFileSync(resolve(dist, 'docs/index.md'), 'utf8')).toBe(
      readFileSync(
        resolve(dist, 'docs/getting-started/overview/index.md'),
        'utf8'
      )
    );

    for (const match of llms.matchAll(
      /\]\(https:\/\/askrjs\.com\/([^)]+)\)/gu
    )) {
      const path = match[1]!;
      const outputPath = /\.[a-z0-9]+$/iu.test(path)
        ? resolve(dist, path)
        : resolve(dist, path, 'index.html');
      expect(existsSync(outputPath), path).toBe(true);
    }

    for (const page of docsCatalog) {
      const markdown = readFileSync(
        resolve(dist, docsMarkdownPath(page.route)),
        'utf8'
      );
      expect(markdown, page.route).toContain(
        `Source: [https://askrjs.com${page.route}](https://askrjs.com${page.route})`
      );
      expect(markdown, page.route).toBe(renderDocsPageMarkdown(page));
      expect(full, page.route).toContain(
        `Source: [https://askrjs.com${page.route}](https://askrjs.com${page.route})`
      );

      const html = readFileSync(
        resolve(dist, page.route.slice(1), 'index.html'),
        'utf8'
      );
      expect(html, page.route).toContain(
        `<link data-askr-head="" rel="alternate" href="${page.route}/index.md" type="text/markdown">`
      );
      expect(html, page.route).toContain(
        '<link data-askr-head="" rel="describedby" href="/llms.txt" type="text/plain">'
      );
    }
  });

  it('should keep retired URLs as static forwarding pages and out of the sitemap', () => {
    const sitemap = readFileSync(resolve(dist, 'sitemap.xml'), 'utf8');
    for (const [path, destination] of Object.entries(legacyRedirects)) {
      expect(
        docsCatalog.some((page) => page.route === destination),
        destination
      ).toBe(true);
      const html = readFileSync(
        resolve(dist, path.slice(1), 'index.html'),
        'utf8'
      );
      expect(html).toContain(
        `<meta http-equiv="refresh" content="0;url=${destination}">`
      );
      expect(html).toContain(
        `rel="canonical" href="https://askrjs.com${destination}"`
      );
      expect(html).toContain(`href="${destination}"`);
      expect(sitemap).not.toContain(`<loc>https://askrjs.com${path}</loc>`);
      expect(sitemap).not.toContain(`<loc>https://askrjs.com${path}/</loc>`);
    }
  });

  it('should contain every route and the manual GA4 page-view configuration', () => {
    const metadata = JSON.parse(
      readFileSync(resolve(dist, 'metadata.json'), 'utf8')
    ) as StaticMetadata;
    const expectedRoutes = Object.keys(routeMetadata).length;

    expect(metadata.totalRoutes).toBe(expectedRoutes);
    expect(metadata.successful).toBe(expectedRoutes);
    expect(metadata.failed).toBe(0);

    const htmlFiles = readdirSync(dist, { recursive: true })
      .map(String)
      .filter((file) => file.endsWith('.html'));
    expect(htmlFiles.length).toBeGreaterThanOrEqual(expectedRoutes);

    const packageVersions = new Set(
      Object.keys(
        JSON.parse(readFileSync(resolve(root, 'package-lock.json'), 'utf8'))
          .packages as Record<string, unknown>
      )
        .filter((path) => path.startsWith('node_modules/@askrjs/'))
        .map((path) =>
          JSON.parse(readFileSync(resolve(root, path, 'package.json'), 'utf8'))
        )
        .map((manifest) => String(manifest.version))
    );

    for (const file of htmlFiles) {
      const html = readFileSync(resolve(dist, file), 'utf8');
      expect(html, file).toContain('G-TXZTWQFV59');
      expect(html, file).toContain('send_page_view: false');
      expect(html.match(/gtag\('config', 'G-TXZTWQFV59'/gu), file).toHaveLength(
        1
      );
      expect(html, file).not.toContain("gtag('event', 'page_view'");
      for (const version of packageVersions) {
        expect(
          html,
          `${file} renders package version ${version}`
        ).not.toContain(version);
      }
    }
  });
});
