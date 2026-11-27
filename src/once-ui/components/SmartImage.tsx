import Image from "next/image";
import dynamic from "next/dynamic";
import React, { CSSProperties } from "react";

import { Flex } from "./Flex";
import { Skeleton } from "./Skeleton";

const EnlargeableImage = dynamic(() =>
  import("./EnlargeableImage").then((module) => module.EnlargeableImage),
);

export interface SmartImageProps extends React.ComponentProps<typeof Flex> {
  aspectRatio?: string;
  height?: number;
  alt?: string;
  isLoading?: boolean;
  objectFit?: CSSProperties["objectFit"];
  enlarge?: boolean;
  src: string;
  unoptimized?: boolean;
  sizes?: string;
  priority?: boolean;
}

const SmartImage: React.FC<SmartImageProps> = ({
  aspectRatio,
  height,
  alt = "",
  isLoading = false,
  objectFit = "cover",
  enlarge = false,
  src,
  unoptimized = false,
  priority = false,
  sizes = "100vw",
  style,
  ...rest
}) => {
  const isVideo = src.toLowerCase().endsWith(".mp4");
  const youtubeId = src.match(
    /(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  )?.[1];

  return (
    <Flex
      fillWidth
      overflow="hidden"
      position="relative"
      zIndex={0}
      cursor={enlarge ? "interactive" : ""}
      style={{
        outline: "none",
        isolation: "isolate",
        height: aspectRatio ? undefined : height ? `${height}rem` : "100%",
        aspectRatio,
        ...style,
      }}
      {...rest}
    >
      {isLoading && <Skeleton shape="block" />}
      {!isLoading && isVideo && (
        <video
          src={src}
          controls
          muted
          playsInline
          preload="none"
          style={{ width: "100%", height: "100%", objectFit }}
        />
      )}
      {!isLoading && youtubeId && (
        <iframe
          title={alt || "Embedded video"}
          width="100%"
          height="100%"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?controls=1&rel=0`}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ border: 0, objectFit }}
        />
      )}
      {!isLoading && !isVideo && !youtubeId && enlarge && (
        <EnlargeableImage
          src={src}
          alt={alt}
          sizes={sizes}
          objectFit={objectFit}
          priority={priority}
          unoptimized={unoptimized}
        />
      )}
      {!isLoading && !isVideo && !youtubeId && !enlarge && (
        <Image
          src={src}
          alt={alt}
          priority={priority}
          sizes={sizes}
          unoptimized={unoptimized}
          fill
          style={{ objectFit }}
        />
      )}
    </Flex>
  );
};

SmartImage.displayName = "SmartImage";

export { SmartImage };
