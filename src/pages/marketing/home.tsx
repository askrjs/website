import { Link } from '@askrjs/askr/router';
import { ArrowRightIcon } from '@askrjs/lucide';
import { Button, Container, CopyButton } from '@askrjs/themes/components';
import { exampleSource } from '../example-source';
import { WakeAskr } from '../examples/wake-askr';
import { SampleCode } from '../sample-code';

const installCommand = 'npx @askrjs/cli@latest create startkit my-app';
const wakeSource = exampleSource('./examples/wake-askr.tsx').replace(
  '  // prettier-ignore\n',
  ''
);

const paths = [
  {
    title: 'Components',
    description:
      'Style your menu however you like. Askr’s fully tested headless components handle keyboard navigation and focus for you.',
    href: '/docs/components',
    label: 'Browse components',
  },
  {
    title: 'Routing and data',
    description:
      'One route can handle the whole pajama collection. Its loader uses the product ID in the URL to fetch the right pair.',
    href: '/docs/routing',
    label: 'Define a route',
  },
  {
    title: 'Themes and more',
    description:
      'Start with the default theme. Change one color token and every button that uses it follows suit.',
    href: '/docs/components/theme-tokens-modes-and-direction',
    label: 'Customize a theme',
  },
] as const;

function LandingExample() {
  return (
    <figure class="landing-example">
      <figcaption>
        <h1 id="hero-title">This framework is the cat’s pajamas.</h1>
        <WakeAskr />
      </figcaption>
      <div class="landing-source">
        <div class="landing-file">
          <span>wake-askr.tsx</span>
          <CopyButton
            text={wakeSource}
            label="Copy example"
            title="Copy example"
            size="icon-sm"
          />
        </div>
        <pre aria-label="Source for waking Askr">
          <SampleCode code={wakeSource} />
        </pre>
      </div>
    </figure>
  );
}

export function HomePage() {
  return (
    <section class="landing-hero" aria-labelledby="hero-title">
      <Container direction="column" size="xl">
        <div class="landing-page">
          <LandingExample />
          <div class="landing-hero__inner">
            <div class="landing-start">
              <h2>Building apps should be fun</h2>
              <Button asChild>
                <Link href="/docs/getting-started">Get started</Link>
              </Button>
            </div>
            <div class="landing-intro">
              <p>
                Askr is a TypeScript framework with built-in routing,
                components, data loading, and a server.
              </p>
              <p>
                Say you’re building a little shop. The product page, the “Add to
                cart” button, and the server code that saves the cart all live
                in the same project.
              </p>
              <div class="landing-install">
                <code>{installCommand}</code>
                <CopyButton
                  text={installCommand}
                  label="Copy install command"
                  title="Copy install command"
                  size="icon-sm"
                />
              </div>
            </div>
          </div>
          <nav class="landing-paths__grid" aria-label="Documentation">
            {paths.map(({ title, description, href, label }) => (
              <div key={href}>
                <h2>{title}</h2>
                <p>{description}</p>
                <Link href={href}>
                  {label} <ArrowRightIcon size={16} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  );
}
