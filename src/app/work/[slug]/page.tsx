import { notFound } from "next/navigation";
import { CustomMDX } from "@/components/mdx";
import { getPosts } from "@/app/utils/utils";
import { AvatarGroup } from "@/once-ui/components/AvatarGroup";
import { Button } from "@/once-ui/components/Button";
import { Column } from "@/once-ui/components/Column";
import { Flex } from "@/once-ui/components/Flex";
import { Heading } from "@/once-ui/components/Heading";
import { SmartImage } from "@/once-ui/components/SmartImage";
import { Text } from "@/once-ui/components/Text";
import { ToastProvider } from "@/once-ui/components/ToastProvider";
import { siteUrl } from "@/app/resources/portfolio";
import { person } from "@/app/resources/content";
import { formatDate } from "@/app/utils/formatDate";
import ScrollToHash from "@/components/ScrollToHash";
import { StructuredData } from "@/components/StructuredData";
import { TechBadge } from "@/components/TechBadge";
import { ProjectMediaCarousel } from "@/components/ProjectMediaCarousel";
import styles from "./page.module.scss";

interface WorkParams {
  params: {
    slug: string;
  };
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params: { slug } }: WorkParams) {
  let post = getPosts(["src", "app", "work", "projects"]).find((post) => post.slug === slug);

  if (!post) {
    return;
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
    images,
  } = post.metadata;
  let ogImage = image
    ? `${siteUrl}${image}`
    : images[0]
      ? `${siteUrl}${images[0]}`
      : `${siteUrl}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    keywords: post.metadata.tag,
    alternates: { canonical: `/work/${post.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${siteUrl}/work/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function Project({ params }: WorkParams) {
  let post = getPosts(["src", "app", "work", "projects"]).find((post) => post.slug === params.slug);

  if (!post) {
    notFound();
  }

  const technologyStack = post.metadata.tag ?? [];
  const avatars =
    post.metadata.team?.map((person) => ({
      src: person.avatar,
    })) || [];

  return (
    <Column as="main" maxWidth="m" horizontal="center" gap="l">
      <StructuredData
        data={{
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${siteUrl}${post.metadata.image}`
              : post.metadata.images.map((image) => `${siteUrl}${image}`),
            url: `${siteUrl}/work/${post.slug}`,
            keywords: post.metadata.tag,
            author: {
              "@type": "Person",
              "@id": `${siteUrl}/#person`,
              name: person.name,
            },
          }}
      />
      <Column maxWidth="xs" gap="16">
        <Button href="/work" variant="tertiary" weight="default" size="s" prefixIcon="chevronLeft">
          Projects
        </Button>
        <Heading variant="display-strong-s">{post.metadata.title}</Heading>
        {technologyStack.length > 0 && (
          <div className={styles.techStack} aria-label="Technology stack">
            {technologyStack.map((technology) => <TechBadge compact name={technology} key={technology} />)}
          </div>
        )}
        {(post.metadata.category || post.metadata.role || post.metadata.evidence) && (
          <dl className={styles.caseStudyOverview} aria-label="Case study overview">
            {post.metadata.category && <div><dt>Project type</dt><dd>{post.metadata.category}</dd></div>}
            {post.metadata.role && <div><dt>My role</dt><dd>{post.metadata.role}</dd></div>}
            {post.metadata.evidence && <div><dt>Delivery evidence</dt><dd>{post.metadata.evidence}</dd></div>}
          </dl>
        )}
      </Column>
      {post.metadata.images.length > 0 && (
        <SmartImage
          priority
          aspectRatio="16 / 9"
          radius="m"
          objectFit="contain"
          alt={post.metadata.title}
          src={post.metadata.images[0]}
        />
      )}
      <Column className={styles.projectArticle} style={{ margin: "auto" }} as="article" maxWidth="xs">
        <Flex gap="12" marginBottom="24" vertical="center">
          {post.metadata.team && <AvatarGroup reverse avatars={avatars} size="m" />}
          <Text variant="body-default-s" onBackground="neutral-weak">
            {formatDate(post.metadata.publishedAt)}
          </Text>
        </Flex>
        <ToastProvider>
          <CustomMDX source={post.content} />
        </ToastProvider>
      </Column>
      {post.metadata.images.length > 1 && (
        <ProjectMediaCarousel images={post.metadata.images.slice(1)} title={post.metadata.title} />
      )}
      <ScrollToHash />
    </Column>
  );
}
