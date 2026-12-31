import { Link } from '@askrjs/askr/router';
import { Container, Footer } from '@askrjs/themes/components';

const links = [
  { href: '/', label: 'Home' },
  { href: '/docs/getting-started/overview', label: 'Docs' },
  { href: '/docs/guides/contributing', label: 'Contribute' },
] as const;

export function SiteFooter() {
  return (
    <Footer class="site-footer">
      <Container direction="column" size="xl">
        <div class="site-footer__row">
          <span>© 2026 Askr contributors</span>
          <nav aria-label="Footer">
            {links.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <a href="https://github.com/askrjs/askr">GitHub</a>
          </nav>
        </div>
      </Container>
    </Footer>
  );
}
