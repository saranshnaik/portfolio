import { db } from '@/lib/db';
import { profile, socialLinks } from '@/lib/db/schema';
import { asc } from 'drizzle-orm';
import Section from '@/components/Section';
import Row from '@/components/Row';
import CopyButton from '@/components/CopyButton';
import ExternalLink from '@/components/ExternalLink';
import { resumeLinkProps } from '@/lib/paths';
import { availability } from '@/content/site';

// "https://www.github.com/x/" -> "github.com/x"
const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const linkClass = 'inline-block underline-offset-4 decoration-text-muted/50 hover:underline hover:text-accent transition-colors';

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

      <ul className="mt-10 flex flex-col gap-3 text-base text-text">
        {profileData.email && (
          <Row as="li" label="Email">
            <span className="flex flex-wrap items-center gap-x-4">
              <a href={`mailto:${profileData.email}`} className={`break-all ${linkClass}`}>
                {profileData.email}
              </a>
              <CopyButton value={profileData.email} label="Copy email address" />
            </span>
          </Row>
        )}
        {profileData.phone && (
          <Row as="li" label="Phone">
            <a href={`tel:${profileData.phone.replace(/[^\d+]/g, '')}`} className={linkClass}>
              {profileData.phone}
            </a>
          </Row>
        )}
        {profileData.resumeUrl && (
          <Row as="li" label="Resume">
            <a {...resumeLinkProps(profileData.resumeUrl)} className={linkClass}>
              Download PDF
            </a>
          </Row>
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
