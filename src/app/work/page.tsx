import type { Metadata } from "next";

import { work } from "@/app/resources/content";
import { profile, siteUrl } from "@/app/resources/portfolio";
import { getPosts } from "@/app/utils/utils";
import { StructuredData } from "@/components/StructuredData";
import { Projects } from "@/components/work/Projects";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: work.title,
  description: work.description,
  alternates: { canonical: "/work" },
  openGraph: { title: work.title, description: work.description, url: "/work", type: "website" },
};

export default function WorkPage() {
  const projects = getPosts(["src", "app", "work", "projects"]);
  return (
    <main className={styles.page}>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: work.title, description: work.description, url: `${siteUrl}/work`, author: { "@id": `${siteUrl}/#person`, "@type": "Person", name: profile.name }, hasPart: projects.map((project) => ({ "@type": "CreativeWork", name: project.metadata.title, description: project.metadata.summary, url: `${siteUrl}/work/${project.slug}`, image: project.metadata.images[0] ? `${siteUrl}${project.metadata.images[0]}` : undefined })) }} />
      <header className={styles.hero}><p className={styles.eyebrow}>Selected work</p><h1 className={styles.title}>A QR-based customer satisfaction survey.</h1><p className={styles.lead}>A web survey designed to make it simple for customers to share feedback and for teams to manage responses.</p></header>
      <Projects />
    </main>
  );
}
