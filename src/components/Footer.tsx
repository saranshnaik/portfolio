import { db } from '@/lib/db';
import { profile } from '@/lib/db/schema';
import Container from '@/components/Container';

const SOURCE_URL = 'https://github.com/saranshnaik/portfolio';

export default async function Footer() {
  const profileData = await db.select().from(profile).limit(1).then((rows) => rows[0]);
  // Static export: the year is fixed at build time, and every push rebuilds the site.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="py-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-text-muted">
        <p>
          © {year} {profileData?.name ?? 'Saransh Naik'}
        </p>
        <p>
          Built with Next.js ·{' '}
          <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-text hover:text-accent transition-colors">
            Source on GitHub <span aria-hidden="true">↗</span>
          </a>
        </p>
      </Container>
    </footer>
  );
}
