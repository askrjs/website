import { Link, currentRoute } from '@askrjs/askr/router';
import { ArrowLeftIcon, ArrowRightIcon, CopyIcon } from '@askrjs/lucide';
import { docsByRoute, docsSections, resolveDocsRoute } from './catalog';
import { cliSnapshot } from './cli-snapshot';
import { InlineProse } from './prose';
import { apiProse } from './api-prose';
import { componentDemoFor, themedPreviews } from './component-demos';
import { componentPropReferences } from './component-props';
import { resolveHeadingBodies } from './heading-bodies';
import { upgradeGuidance } from './release-notes';
import type { DocsHeadingDefinition, DocsPageDefinition } from './types';
import { buildUsageGuide, routeExampleFor } from './usage-guide';
import { SampleCode } from '../sample-code';

function CodeBlock({ code }: { code: string }) {
  return (
    <div class="code-block" data-code-block>
      <button
        class="code-block__copy"
        type="button"
        aria-label="Copy code"
        title="Copy code"
        onClick={(event: Event) => {
          void navigator.clipboard?.writeText(code);
          const button = event.currentTarget as HTMLButtonElement;
          button.dataset.copied = 'true';
          window.setTimeout(() => delete button.dataset.copied, 1200);
        }}
      >
        <CopyIcon size={15} aria-hidden="true" />
        <span>Copy</span>
      </button>
      <pre>
        <SampleCode code={code} />
      </pre>
    </div>
  );
}

function HeadingContentList({
  headings,
  page,
}: {
  headings: readonly DocsHeadingDefinition[];
  page: DocsPageDefinition;
}) {
  return (
    <>
      {headings.map((item) => (
        <HeadingContent key={item.id} item={item} page={page} />
      ))}
    </>
  );
}

function DocsLandingDetails() {
  return (
    <section aria-labelledby="upgrade-guidance">
      <h2 id="upgrade-guidance" class="anchored-heading">
        <a href="#upgrade-guidance">Upgrade guidance</a>
      </h2>
      {upgradeGuidance.map((note) => (
        <article key={note.title} class="docs-release-note">
          <h3>{note.title}</h3>
          <p>
            <small>{note.when}</small>
          </p>
          <p>{note.summary}</p>
        </article>
      ))}
    </section>
  );
}

function CliReferenceSection() {
  return (
    <section aria-labelledby="published-commands">
      <h2 id="published-commands" class="anchored-heading">
        <a href="#published-commands">Published commands</a>
      </h2>
      <p>
        Run <code>askr &lt;command&gt; --help</code> for the options available
        in your installed CLI.
      </p>
      <div class="api-table-wrap">
        <table class="api-table">
          <thead>
            <tr>
              <th>Command</th>
              <th>Run</th>
            </tr>
          </thead>
          <tbody>
            {cliSnapshot.commands.map((command) => (
              <tr key={command}>
                <td>
                  <code>{command}</code>
                </td>
                <td>
                  <code>askr {command} --help</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function UsageGuide({ page }: { page: DocsPageDefinition }) {
  const guide = buildUsageGuide(page, routeExampleFor(page.route));
  if (!guide) return null;
  return (
    <section class="docs-usage" aria-labelledby="how-to-use">
      <h2 id="how-to-use" class="anchored-heading">
        <a href="#how-to-use">Example</a>
      </h2>
      {guide.intro && (
        <p>
          <InlineProse text={guide.intro} />
        </p>
      )}
      {guide.themed ? (
        guide.themed.map((example) => {
          const Preview = themedPreviews[example.name];
          return (
            <div
              class="component-demo"
              data-component-demo={example.name}
              key={example.name}
            >
              <h3>{example.title}</h3>
              <div class="component-demo__surface">
                <Preview />
              </div>
              <details class="component-demo__source">
                <summary>View code</summary>
                <CodeBlock code={example.code} />
              </details>
            </div>
          );
        })
      ) : (
        <>
          <CodeBlock code={guide.code} />
          <ComponentDemo page={page} />
        </>
      )}
    </section>
  );
}

function ComponentDemo({ page }: { page: DocsPageDefinition }) {
  const demo = componentDemoFor(page.title);
  if (!demo) return null;
  const Demo = demo.component;
  return (
    <div class="component-demo" data-component-demo>
      <strong>{demo.title}</strong>
      <p>{demo.description}</p>
      <Demo />
    </div>
  );
}

function ComponentPropsReference({ page }: { page: DocsPageDefinition }) {
  const references = componentPropReferences(page);
  if (references.length === 0) return null;
  return (
    <section aria-labelledby="published-props">
      <h2 id="published-props" class="anchored-heading">
        <a href="#published-props">Published props</a>
      </h2>
      <p>
        Generated from the TypeScript declarations shipped by the installed
        package. Named types in the Type column define the accepted values.
      </p>
      {references.map((reference) => (
        <div class="component-props" key={reference.name}>
          <h3>
            <code>{reference.name}</code>
          </h3>
          <p>
            Import from <code>{reference.importName}</code>.
          </p>
          <div class="api-table-wrap">
            <table class="api-table">
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {reference.members.map((member) => (
                  <tr key={member.name}>
                    <td>
                      <code>{member.name}</code>
                    </td>
                    <td>
                      <code>{member.signature}</code>
                    </td>
                    <td>
                      <code>{member.tags?.default?.join(' ') || '—'}</code>
                    </td>
                    <td>
                      <InlineProse
                        text={apiProse(
                          member.summary || '—',
                          reference.importName
                        )}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  );
}

function HeadingContent({
  item,
  page,
}: {
  item: DocsHeadingDefinition;
  page: DocsPageDefinition;
  [prop: string]: unknown;
}) {
  return (
    <section aria-labelledby={item.id}>
      <h2 id={item.id} class="anchored-heading">
        <a href={`#${item.id}`}>{item.title}</a>
      </h2>
      <p>
        <InlineProse text={item.body} />
      </p>
      {item.code && <CodeBlock code={item.code} />}
      {page.navGroup === 'UI & Components' &&
        item.title === 'Keyboard and accessibility' && (
          <aside class="docs-callout" data-tone="accessibility">
            <strong>Accessibility note</strong>
            <p>
              Test the rendered control with a keyboard and a screen reader. The
              headless primitive supplies behavior; your labels, help text,
              focus order, and contrast remain application responsibilities.
            </p>
          </aside>
        )}
    </section>
  );
}

function PreviousNext({ page }: { page: DocsPageDefinition }) {
  const previous = page.previous ? docsByRoute.get(page.previous) : undefined;
  const next = page.next ? docsByRoute.get(page.next) : undefined;
  return (
    <nav class="docs-pagination" aria-label="Documentation pagination">
      {previous ? (
        <Link href={previous.route}>
          <ArrowLeftIcon size={16} aria-hidden="true" />
          <span>
            <small>Previous</small>
            {previous.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.route}>
          <span>
            <small>Next</small>
            {next.title}
          </span>
          <ArrowRightIcon size={16} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}

export default function DocsPage() {
  const route = resolveDocsRoute(currentRoute());
  const page = docsByRoute.get(route);
  if (!page)
    return (
      <article class="docs-article">
        <h1>Documentation page not found</h1>
      </article>
    );
  const group = docsSections.find((section) => section.label === page.navGroup);
  return (
    <article class="docs-article" data-docs-route={page.route}>
      <nav class="docs-breadcrumbs" aria-label="Breadcrumb">
        <Link href="/docs/getting-started/overview">Docs</Link>
        <span aria-hidden="true">/</span>
        {group && page.route !== group.landingRoute && (
          <>
            <Link href={group.landingRoute}>{group.label}</Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span aria-current="page">{page.title}</span>
      </nav>
      <header class="docs-article__header">
        <div class="docs-eyebrow">
          <span>{page.navGroup}</span>
          {page.status !== 'stable' && (
            <span data-status={page.status}>{page.status}</span>
          )}
        </div>
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </header>
      {page.status !== 'stable' && (
        <aside class="docs-callout" data-tone="warning">
          <strong>
            {page.status === 'experimental'
              ? 'Experimental surface'
              : 'Published limitation'}
          </strong>
          <p>
            This surface ships in the pinned package version, but its contract
            is still shallow or limited. Validate it against your use case
            before depending on it broadly.
          </p>
        </aside>
      )}
      <UsageGuide page={page} />
      <ComponentPropsReference page={page} />
      <HeadingContentList headings={resolveHeadingBodies(page)} page={page} />
      {page.route === '/docs/getting-started/overview' && (
        <DocsLandingDetails />
      )}
      {page.route === '/docs/tooling/cli-overview' && <CliReferenceSection />}
      <aside class="docs-callout" data-tone="authority">
        <strong>Published packages are authoritative</strong>
        <p>
          Examples may lag behind a published contract. When guidance differs,
          verify the exports and TypeScript declarations in your installed
          package, then file an issue so the example can be corrected.
        </p>
      </aside>
      <PreviousNext page={page} />
    </article>
  );
}

export { CodeBlock };
