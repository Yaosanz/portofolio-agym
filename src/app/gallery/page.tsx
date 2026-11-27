import { Column } from "@/once-ui/components/Column";
import { Heading } from "@/once-ui/components/Heading";
import { Text } from "@/once-ui/components/Text";
import MasonryGrid from "@/components/gallery/MasonryGrid";
import { siteUrl } from "@/app/resources/portfolio";
import { gallery, person } from "@/app/resources/content";
import { StructuredData } from "@/components/StructuredData";

export async function generateMetadata() {
  const title = gallery.title;
  const description = gallery.description;
  const ogImage = `${siteUrl}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    alternates: { canonical: "/gallery" },
    openGraph: {
      title,
      description,
      type: "website",
      url: `${siteUrl}/gallery`,
      images: [
        {
          url: ogImage,
          alt: title,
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

export default function Gallery() {
  return (
    <Column as="main" fillWidth maxWidth="m" gap="xl">
      <StructuredData
        data={{
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: gallery.title,
            description: gallery.description,
            url: `${siteUrl}/gallery`,
            image: gallery.images.map((image) => ({
              "@type": "ImageObject",
              url: `${siteUrl}${image.src}`,
              description: image.alt,
            })),
            author: {
              "@type": "Person",
              name: person.name,
              image: {
                "@type": "ImageObject",
                url: `${siteUrl}${person.avatar}`,
              },
            },
          }}
      />
      <Column paddingX="l" gap="12">
        <Heading as="h1" variant="display-strong-s">A visual notebook.</Heading>
        <Text onBackground="neutral-weak" variant="body-default-l">Selected moments, environments, and visual references from my journey.</Text>
      </Column>
      <MasonryGrid images={gallery.images} />
    </Column>
  );
}
