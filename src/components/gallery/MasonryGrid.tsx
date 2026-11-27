"use client";

import { useState } from "react";

import { SmartImage } from "@/once-ui/components/SmartImage";
import styles from "./Gallery.module.scss";

const INITIAL_IMAGE_COUNT = 8;
const IMAGE_BATCH_SIZE = 6;

interface GalleryImage {
  src: string;
  alt: string;
  orientation: string;
}

interface MasonryGridProps {
  images: GalleryImage[];
}

export default function MasonryGrid({ images }: MasonryGridProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_IMAGE_COUNT);
  const visibleImages = images.slice(0, visibleCount);
  const hasMore = visibleCount < images.length;

  return (
    <section className={styles.gallery} aria-label="Photo gallery">
      <div className={styles.masonryGrid}>
        {visibleImages.map((image, index) => (
          <SmartImage
            priority={index === 0}
            sizes="(max-width: 560px) calc(100vw - 32px), (max-width: 1024px) 50vw, (max-width: 1440px) 33vw, 25vw"
            key={image.src}
            radius="m"
            aspectRatio={image.orientation === "horizontal" ? "16 / 9" : "9 / 16"}
            src={image.src}
            alt={
              image.alt === "image" || !image.alt
                ? `Portfolio gallery image ${index + 1}`
                : image.alt
            }
            className={styles.gridItem}
          />
        ))}
      </div>
      {hasMore && (
        <button
          type="button"
          className={styles.loadMore}
          onClick={() =>
            setVisibleCount((count) => Math.min(count + IMAGE_BATCH_SIZE, images.length))
          }
        >
          Load more photos
        </button>
      )}
    </section>
  );
}
