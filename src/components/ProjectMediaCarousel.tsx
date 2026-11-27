"use client";

import { useState } from "react";
import { SmartImage } from "@/once-ui/components/SmartImage";
import styles from "./ProjectMediaCarousel.module.scss";

interface ProjectMediaCarouselProps {
  images: string[];
  title: string;
}

export function ProjectMediaCarousel({ images, title }: ProjectMediaCarouselProps) {
  const [active, setActive] = useState(0);
  const last = images.length - 1;
  const select = (index: number) => setActive((index + images.length) % images.length);

  if (!images.length) return null;

  return (
    <section
      className={styles.carousel}
      aria-label={`${title} media gallery`}
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") select(active - 1);
        if (event.key === "ArrowRight") select(active + 1);
      }}
    >
      <div className={styles.viewport} aria-live="polite">
        <SmartImage
          key={images[active]}
          className={styles.media}
          priority={active === 0}
          aspectRatio="16 / 10"
          radius="m"
          objectFit="contain"
          enlarge={!images[active].toLowerCase().endsWith(".mp4")}
          alt={`${title} media ${active + 1} of ${images.length}`}
          src={images[active]}
          sizes="(max-width: 768px) calc(100vw - 2rem), 768px"
        />
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.control} onClick={() => select(active - 1)} aria-label="Previous media" disabled={!last}>
          Previous
        </button>
        <span className={styles.status}>{active + 1} / {images.length}</span>
        <button type="button" className={styles.control} onClick={() => select(active + 1)} aria-label="Next media" disabled={!last}>
          Next
        </button>
      </div>
      {images.length > 1 && (
        <div className={styles.pagination} aria-label="Choose media">
          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              className={index === active ? styles.activeDot : styles.dot}
              onClick={() => select(index)}
              aria-label={`Show media ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
