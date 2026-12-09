import { db } from '@/lib/db';
import { profile, socialLinks } from '@/lib/db/schema';
import { asc } from 'drizzle-orm';
import Container from '@/components/Container';
import Icons from '@/components/Icons';
import { resumeLinkProps } from '@/lib/paths';
import { availability, facts } from '@/content/site';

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
        {availability.open && (
          <p className="flex items-center gap-2.5 font-mono text-[13px] text-accent">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>
              {availability.badge}
              {availability.badgeDetail && <span className="hidden sm:inline"> · {availability.badgeDetail}</span>}
            </span>
          </p>
        )}

        <h1 className="mt-6 font-serif text-5xl sm:text-6xl leading-[1.05] tracking-tight text-text">
          {profileData.name}
        </h1>
        <p className="mt-4 text-lg text-text-muted">{profileData.title}</p>
        <p className="mt-6 max-w-xl text-lg leading-8 text-text">{profileData.tagline}</p>

        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
          {profileData.resumeUrl && (
            <a
              {...resumeLinkProps(profileData.resumeUrl)}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-4 text-sm font-medium text-bg hover:bg-accent-hover transition-colors"
            >
              <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6M7 3h7l5 5v11a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z" /></svg>
              View resume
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

        {facts.length > 0 && (
          <dl className="mt-16 grid grid-cols-2 sm:grid-cols-4 border-y border-border">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`flex flex-col-reverse justify-end py-5 ${i % 2 === 1 ? 'pl-5 border-l border-border' : ''} ${i > 0 ? 'sm:pl-5 sm:border-l sm:border-border' : ''} ${i >= 2 ? 'border-t border-border sm:border-t-0' : ''}`}
              >
                <dt className="mt-1 font-mono text-[13px] leading-5 text-text-muted">{f.label}</dt>
                <dd className="font-serif text-2xl text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}
