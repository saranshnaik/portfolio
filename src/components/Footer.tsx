import { db } from '@/lib/db';
import { profile } from '@/lib/db/schema';
import Container from '@/components/Container';
import ExternalLink from '@/components/ExternalLink';

const SOURCE_URL = 'https://github.com/saranshnaik/portfolio';

export default async function Footer() {
  const profileData = await db.select().from(profile).limit(1).then((rows) => rows[0]);
  // Static export: the year is fixed at build time, and every push rebuilds the site.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="py-8 flex items-center justify-between gap-4 text-sm text-text-muted">
        <p>
          © {year} {profileData?.name ?? 'Saransh Naik'}
        </p>
        <ExternalLink href={SOURCE_URL}>Source</ExternalLink>
      </Container>
    </footer>
  );
}
