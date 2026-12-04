import { db } from '@/lib/db';
import { profile, socialLinks } from '@/lib/db/schema';
import { asc } from 'drizzle-orm';
import Container from '@/components/Container';
import Icons from '@/components/Icons';
import { resumeLinkProps } from '@/lib/paths';
import { availability } from '@/content/site';

// "LeetCode [1537]" -> "LeetCode": the hero shows short names; Contact shows full labels.
const shortLabel = (label: string) => label.replace(/\s*\[.*\]\s*$/, '');

export default async function Hero() {
  const profileData = await db.select().from(profile).limit(1).then((rows) => rows[0]);
  const links = await db.select().from(socialLinks).orderBy(asc(socialLinks.displayIndex));

  if (!profileData) return null;

  const linkClass =
    'inline-flex h-10 items-center gap-2 text-sm text-text-muted hover:text-text transition-colors';

  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
      <Container>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-text">{profileData.name}</h1>
        <p className="mt-3 text-lg text-text-muted">{profileData.title}</p>
        <p className="mt-6 max-w-xl text-base leading-7 text-text">{profileData.tagline}</p>

        {availability.open && (
          <p className="mt-6 flex items-center gap-2.5 text-sm text-text-muted">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>
              {availability.badge}
              {availability.badgeDetail && ` · ${availability.badgeDetail}`}
            </span>
          </p>
        )}

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
          {profileData.resumeUrl && (
            <a
              {...resumeLinkProps(profileData.resumeUrl)}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-text px-4 text-sm font-medium text-bg hover:bg-white transition-colors"
            >
              <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Download resume
            </a>
          )}
          {/* 2x2 grid on phones so nothing wraps unevenly; one row from sm up. */}
          <div className="grid grid-cols-2 gap-x-8 sm:flex sm:items-center sm:gap-x-5">
            <a href={`mailto:${profileData.email}`} className={linkClass}>
              <Icons.email aria-hidden="true" className="w-4 h-4" />
              Email
            </a>
            {links.map((link) => {
              const Icon = Icons[link.icon?.toLowerCase()] || Icons[link.platform?.toLowerCase()] || Icons.website;
              return (
                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Icon aria-hidden="true" className="w-4 h-4" />
                  {shortLabel(link.label)}
                </a>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
