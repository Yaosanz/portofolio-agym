"use client";

import { Flex } from "./Flex";
import { SmartImage } from "./SmartImage";
import { useEffect, useState, useRef } from "react";

interface Image {
  src: string;
  alt: string;
}

interface CarouselProps extends React.ComponentProps<typeof Flex> {
  images: Image[];
  aspectRatio?: string;
  sizes?: string;
  revealedByDefault?: boolean;
  priority?: boolean;
}

const Carousel: React.FC<CarouselProps> = ({
  images = [],
  aspectRatio = "16 / 9",
  sizes,
  revealedByDefault = false,
  priority = false,
  ...rest
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState(revealedByDefault);
  const [initialTransition, setInitialTransition] = useState(revealedByDefault);
  const nextImageRef = useRef<HTMLImageElement | null>(null);
  const transitionTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const preloadNextImage = (nextIndex: number) => {
    if (nextIndex >= 0 && nextIndex < images.length) {
      nextImageRef.current = new Image();
      nextImageRef.current.src = images[nextIndex].src;
    }
  };

  const handleImageClick = () => {
    if (images.length > 1) {
      const nextIndex = (activeIndex + 1) % images.length;
      handleControlClick(nextIndex);
    }
  };

  const handleControlClick = (nextIndex: number) => {
    if (nextIndex !== activeIndex && !transitionTimeoutRef.current) {
      preloadNextImage(nextIndex);

      setIsTransitioning(false);

      transitionTimeoutRef.current = setTimeout(() => {
        setActiveIndex(nextIndex);

        setTimeout(() => {
          setIsTransitioning(true);
          transitionTimeoutRef.current = undefined;
        }, 300);
      }, 800);
    }
  };

  useEffect(() => {
    if (!revealedByDefault && !initialTransition) {
      setIsTransitioning(true);
      setInitialTransition(true);
    }
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, [revealedByDefault, initialTransition]);

  if (images.length === 0) {
    return null;
  }

  return (
    <Flex fillWidth gap="12" direction="column" {...rest}>
      <Flex
        onClick={handleImageClick}
        fillWidth
        aspectRatio={aspectRatio}
        style={{ opacity: isTransitioning ? 1 : 0, transition: "opacity 300ms ease" }}
      >
        <SmartImage
          sizes={sizes}
          priority={priority}
          radius="l"
          border="neutral-alpha-weak"
          alt={images[activeIndex]?.alt}
          aspectRatio={aspectRatio}
          src={images[activeIndex]?.src}
          style={{
            ...(images.length > 1 && {
              cursor: "pointer",
            }),
          }}
        />
      </Flex>
      {images.length > 1 && (
        <Flex gap="4" paddingX="s" fillWidth horizontal="center">
          {images.map((_, index) => (
            <button
              type="button"
              key={index}
              aria-label={`Show image ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => handleControlClick(index)}
              style={{
                width: "100%",
                height: "var(--static-space-2)",
                padding: 0,
                border: 0,
                background:
                  activeIndex === index
                    ? "var(--neutral-on-background-strong)"
                    : "var(--neutral-alpha-medium)",
                cursor: "pointer",
                transition: "background 0.3s ease",
              }}
            />
          ))}
        </Flex>
      )}
    </Flex>
  );
};

Carousel.displayName = "Carousel";
export { Carousel };
