import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { experience } from "@/app/resources/content";
import { experiences, profile, siteUrl } from "@/app/resources/portfolio";
import { StructuredData } from "@/components/StructuredData";
import { TechBadge } from "@/components/TechBadge";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: experience.title,
  description: experience.description,
  alternates: { canonical: "/experience" },
  openGraph: { title: experience.title, description: experience.description, url: "/experience", images: [{ url: profile.image, alt: profile.name }] },
};

export default function ExperiencePage() {
  return (
    <main className={styles.page}>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: experience.title, description: experience.description, url: `${siteUrl}/experience`, author: { "@id": `${siteUrl}/#person`, "@type": "Person", name: profile.name }, mainEntity: { "@type": "ItemList", itemListElement: experiences.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: `${item.role} at ${item.company}` })) } }} />
      <section className={styles.hero}>
        <div><p className={styles.eyebrow}>Experience</p><h1 className={styles.title}>IT support that keeps essential services running.</h1><p className={styles.lead}>Experience across banking devices, branch technology, network installation, and customer-focused web applications.</p></div>
        <div className={styles.heroImage}><Image src={profile.image} alt={profile.name} fill priority unoptimized sizes="(max-width: 760px) calc(100vw - 32px), 560px" /></div>
      </section>
      <section className={styles.timeline} aria-label="Professional timeline">
        {experiences.map((item) => (
          <article className={styles.experience} key={`${item.company}-${item.period}`}>
            <div className={styles.period}>{item.period}</div>
            <div>
              <div className={styles.companyHeading}>
                {"logo" in item && item.logo && <div className={styles.companyLogo}><Image src={item.logo} alt={`${item.company} logo`} width={64} height={64} unoptimized /></div>}
                <h2>{item.company}</h2>
              </div>
              <p className={styles.role}>{item.role}</p><p className={styles.description}>{item.description}</p><ul className={styles.highlights}>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className={styles.tags}>{item.technologies.map((tech) => <TechBadge compact name={tech} key={tech} />)}</div><div className={styles.links}>{item.projects.map((project) => <Link className={styles.link} href={project.href} key={project.href}>{project.label} →</Link>)}</div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
