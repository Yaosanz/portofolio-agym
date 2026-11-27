import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { about } from '@/app/resources/content';
import { education, organization, personSchema, profile, siteUrl, skillGroups } from '@/app/resources/portfolio';
import { StructuredData } from '@/components/StructuredData';
import { TechBadge } from '@/components/TechBadge';
import styles from './page.module.scss';

export const metadata: Metadata = {
  title: about.title,
  description: about.description,
  alternates: { canonical: '/about' },
  openGraph: { title: about.title, description: about.description, url: '/about', type: 'profile', images: [{ url: profile.image, alt: profile.name }] },
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <StructuredData data={{ '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${siteUrl}/about/#profilepage`, url: `${siteUrl}/about`, name: about.title, description: about.description, mainEntity: personSchema }} />
      <section className={styles.intro}>
        <div className={styles.portrait}>
          <Image src={profile.image} alt={profile.name} fill unoptimized sizes="192px" />
        </div>
        <div>
          <p className={styles.eyebrow}>About</p>
          <h1 className={styles.title}>About {profile.name}</h1>
          <p className={styles.lead}>
            I&apos;m an IT Support professional at Bank Rakyat Indonesia and a Computer Science graduate from Pakuan University. My experience spans banking device operations, branch IT support, customer network installation, and web application development.
          </p>
          <div className={styles.links}>
            <Link className={styles.link} href="/experience">
              Professional experience
            </Link>
            <Link className={styles.link} href="/work">
              Selected work
            </Link>
            <a className={styles.link} href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>
      <section aria-labelledby="education-heading">
        <h2 id="education-heading" className={styles.heading}>
          Education
        </h2>
        <div className={styles.education}>
          <div>
            <h3>{education.degree}</h3>
            <p>
              {education.institution} · {education.period}
            </p>
            <p>{education.focus.join(' · ')}</p>
          </div>
          <div className={styles.gpa}>
            <strong>{education.gpa}</strong>
            <span>Grade point average</span>
          </div>
        </div>
      </section>
      <section aria-labelledby="academic-work-heading">
        <h2 id="academic-work-heading" className={styles.heading}>Academic work</h2>
        <div className={styles.leadership}>
          <h3>{education.thesis}</h3>
          <p>{education.institution} · {education.period}</p>
        </div>
      </section>
      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className={styles.heading}>
          Skills
        </h2>
        <p className={styles.sectionIntro}>Technical, creative, and interpersonal skills from my current CV.</p>
        <div className={styles.skills}>
          {skillGroups.map((group) => (
            <article className={styles.skillGroup} key={group.title}>
              <h4>{group.title}</h4>
              <div className={styles.tags}>
                {group.items.map((skill) => (
                  <TechBadge name={skill} key={skill} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="organization-heading">
        <h2 id="organization-heading" className={styles.heading}>
          Organizational experience
        </h2>
        <div className={styles.leadership}>
          <h3>
            {organization.role} · {organization.name}
          </h3>
          <p>{organization.period}</p>
          <p>{organization.description}</p>
        </div>
      </section>
    </main>
  );
}
