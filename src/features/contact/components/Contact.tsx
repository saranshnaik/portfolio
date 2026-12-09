import { db } from '@/lib/db';
import { profile, socialLinks } from '@/lib/db/schema';
import { asc } from 'drizzle-orm';
import Section from '@/components/Section';
import Row from '@/components/Row';
import CopyButton from '@/components/CopyButton';
import ExternalLink from '@/components/ExternalLink';
import { resumeLinkProps } from '@/lib/paths';
import { availability, resumeVariants } from '@/content/site';

// "https://www.github.com/x/" -> "github.com/x"
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const linkClass = 'inline-block link-underline hover:text-text transition-colors';

export default async function Contact() {
  const profileData = await db.select().from(profile).limit(1).then((rows) => rows[0]);
  const links = await db.select().from(socialLinks).orderBy(asc(socialLinks.displayIndex));

  if (!profileData) return null;

  return (
    <Section id="contact" index="06" title="Contact">
      <p className="max-w-xl text-base leading-7 text-text">
        {availability.open
          ? availability.pitch
          : "Whether you have a question or just want to say hi, I'll get back to you."}
      </p>

      {profileData.email && (
        <div className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <a
            href={`mailto:${profileData.email}`}
            className="link-underline break-all font-serif text-xl text-text hover:text-accent transition-colors"
          >
            {profileData.email}
          </a>
          <CopyButton value={profileData.email} label="Copy email address" />
        </div>
      )}

      <ul className="mt-10 flex flex-col gap-3 text-base text-text">
        {profileData.phone && (
          <Row as="li" label="Phone">
            <a href={`tel:${profileData.phone.replace(/[^\d+]/g, '')}`} className={linkClass}>
              {profileData.phone}
            </a>
          </Row>
        )}
        {resumeVariants.length > 0 ? (
          <Row as="li" label="Resume">
            <span className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:gap-x-5">
              {resumeVariants.map((v) => (
                <ExternalLink key={v.url} href={v.url}>
                  {v.label}
                </ExternalLink>
              ))}
            </span>
          </Row>
        ) : (
          profileData.resumeUrl && (
            <Row as="li" label="Resume">
              <a {...resumeLinkProps(profileData.resumeUrl)} className={linkClass}>
                View resume
              </a>
            </Row>
          )
        )}
        {links.map((link) => (
          <Row as="li" key={link.id} label={link.label}>
            <ExternalLink href={link.url}>{displayUrl(link.url)}</ExternalLink>
          </Row>
        ))}
      </ul>
    </Section>
  );
}
