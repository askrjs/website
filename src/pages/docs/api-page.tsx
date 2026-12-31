import { InlineProse } from './prose';
import { Link, currentRoute } from '@askrjs/askr/router';
import { ArrowLeftIcon } from '@askrjs/lucide';
import { apiManifest } from './api-manifest';
import { apiMembers, apiProse } from './api-prose';
import { apiRoute } from './api-route';
import { apiSymbolSets, type ApiSymbolDefinition } from './api-snapshot';
import { resolveDocsRoute } from './catalog';

function ApiSymbolList({
  symbols,
  importName,
}: {
  symbols: readonly ApiSymbolDefinition[];
  importName: string;
}) {
  return (
    <>
      {symbols.map((symbol) => {
        const members = apiMembers(symbol);
        return (
          <article id={symbol.anchor} class="api-symbol" key={symbol.name}>
            <h3>
              <a href={`#${symbol.anchor}`}>
                <code>{symbol.name}</code>
              </a>
              {symbol.typeOnly && <span>type</span>}
            </h3>
            <pre>
              <code>{symbol.signature}</code>
            </pre>
            {symbol.summary && (
              <p class="api-symbol__summary">
                <InlineProse text={apiProse(symbol.summary, importName)} />
              </p>
            )}
            {symbol.remarks && (
              <p class="api-symbol__remarks">
                <InlineProse text={apiProse(symbol.remarks, importName)} />
              </p>
            )}
            {symbol.tags?.example?.map((example) => (
              <pre>
                <code>{example}</code>
              </pre>
            ))}
            {members.length > 0 && (
              <dl class="api-symbol__members">
                {members.map((member) => (
                  <div key={member.name}>
                    <dt>
                      <code>{member.name}</code>
                    </dt>
                    <dd>
                      {member.summary ? (
                        <InlineProse
                          text={apiProse(member.summary, importName)}
                        />
                      ) : (
                        <code>{member.signature}</code>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        );
      })}
    </>
  );
}

export default function ApiPage() {
  const route = resolveDocsRoute(currentRoute());
  const entrypoint = apiManifest.find(
    (candidate) => apiRoute(candidate) === route
  );
  if (!entrypoint)
    return (
      <article class="docs-article">
        <h1>API entrypoint not found</h1>
      </article>
    );
  const symbols = apiSymbolSets[entrypoint.symbolSet] ?? [];
  return (
    <article class="docs-article docs-api-page" data-docs-route={route}>
      <nav class="docs-breadcrumbs" aria-label="Breadcrumb">
        <Link href="/docs/getting-started/overview">Docs</Link>
        <span>/</span>
        <Link href="/docs/reference">Reference</Link>
        <span>/</span>
        <Link href="/docs/reference/api">API</Link>
        <span>/</span>
        <span aria-current="page">{entrypoint.importName}</span>
      </nav>
      <header class="docs-article__header">
        <div class="docs-eyebrow">
          <span>API reference</span>
        </div>
        <h1>{entrypoint.importName}</h1>
        <p>
          {symbols.length} exports from {entrypoint.packageName}
        </p>
      </header>
      <section aria-labelledby="exports">
        <h2 id="exports" class="anchored-heading">
          <a href="#exports">Exports</a>
        </h2>
        <div class="api-symbols">
          <ApiSymbolList symbols={symbols} importName={entrypoint.importName} />
        </div>
      </section>
      <nav class="docs-pagination" aria-label="Documentation pagination">
        <Link href="/docs/reference/api">
          <ArrowLeftIcon size={16} aria-hidden="true" />
          <span>
            <small>Back to</small>API Index
          </span>
        </Link>
      </nav>
    </article>
  );
}
