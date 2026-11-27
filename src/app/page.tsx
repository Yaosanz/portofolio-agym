import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { home } from "@/app/resources/content";
import { coreExpertise, engineeringDomains, personSchema, profile, siteUrl } from "@/app/resources/portfolio";
import { EngineeringDomainMap } from "@/components/EngineeringDomainMap";
import { DraggablePortrait, MotionCarousel, MotionSection, MotionSvgLine, ScrambleText, TypewriterText } from "@/components/MotionExperience";
import { Projects } from "@/components/work/Projects";
import { StructuredData } from "@/components/StructuredData";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: home.title,
  description: home.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className={styles.page}>
      <StructuredData data={{ "@context": "https://schema.org", "@graph": [personSchema, { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: `${profile.name} Portfolio`, description: home.description, inLanguage: "en", publisher: { "@id": `${siteUrl}/#person` } }] }} />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><ScrambleText text={`${profile.name} · ${profile.location}`} /></p>
          <h1 id="hero-title" className={styles.title}><span>IT Support</span><span>Technology Operations</span></h1>
          <p className={styles.role}><TypewriterText phrases={["Keeping banking devices reliable.", "Supporting people and IT operations.", "Connecting customers through network support."]} /></p>
          <p className={styles.summary}>{profile.summary}</p>
          <p className={styles.proof}><strong>117</strong><span>ATM/CRM devices maintained and monitored at BRI</span></p>
          <MotionSvgLine className={styles.motionLine} />
          <MotionCarousel />
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/experience">View experience</Link>
            <a className={styles.secondaryAction} href="/resume-rizki-gymnastiar.pdf" target="_blank" rel="noreferrer">Download CV</a>
            <a className={styles.tertiaryAction} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <DraggablePortrait className={styles.portraitShell}>
          <Image className={styles.portrait} src={profile.image} alt={profile.name} fill priority unoptimized sizes="(max-width: 900px) min(100vw - 32px, 480px), 360px" />
          <span className={styles.availability}>IT Support · Bogor</span>
        </DraggablePortrait>
      </section>
      <MotionSection className={styles.scrollReveal} aria-labelledby="selected-work-heading">
        <div className={styles.sectionHeader}><div><p className={styles.sectionLabel}>Selected work</p><h2 id="selected-work-heading" className={styles.sectionHeading}>A customer survey made easy to access.</h2></div><Link className={styles.textLink} href="/work">Explore work →</Link></div>
        <Projects range={[1, 1]} priorityCount={1} />
      </MotionSection>
      <MotionSection className={`${styles.stats} ${styles.scrollReveal}`} aria-label="Professional highlights">
        <div className={styles.stat}><strong>99.49%</strong><span>ATM availability maintained at BRI</span></div>
        <div className={styles.stat}><strong>98.08%</strong><span>CRM availability maintained at BRI</span></div>
        <div className={styles.stat}><strong>40</strong><span>EDC locations monitored each month</span></div>
      </MotionSection>
      <MotionSection className={styles.scrollReveal} aria-labelledby="expertise-heading">
        <p className={styles.sectionLabel}>Areas of experience</p>
        <h2 id="expertise-heading" className={styles.sectionHeading}>Practical IT support across devices, networks, and digital tools.</h2>
        <div className={styles.capabilities}>{coreExpertise.map((item, index) => <div className={styles.capability} key={item}><span>0{index + 1}</span>{item}</div>)}</div>
      </MotionSection>
      <MotionSection className={styles.scrollReveal} aria-labelledby="domain-map-heading">
        <p className={styles.sectionLabel}>IT operations</p>
        <h2 id="domain-map-heading" className={styles.sectionHeading}>Reliable service depends on every link in the support chain.</h2>
        <EngineeringDomainMap domains={engineeringDomains} />
      </MotionSection>
      <MotionSection id="contact" className={`${styles.contactSection} ${styles.scrollReveal}`} aria-labelledby="contact-heading">
        <div>
          <p className={styles.sectionLabel}>Contact</p>
          <h2 id="contact-heading" className={styles.contactHeading}>Let&apos;s connect.</h2>
          <p className={styles.contactCopy}>Reach out about IT support, technology operations, or professional opportunities.</p>
        </div>
        <div className={styles.contactActions}>
          <a className={styles.contactPrimary} href={profile.email}>Email</a>
          <a className={styles.contactSecondary} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className={styles.contactSecondary} href={`tel:${profile.phone}`}>Call</a>
        </div>
      </MotionSection>
    </main>
  );
}
