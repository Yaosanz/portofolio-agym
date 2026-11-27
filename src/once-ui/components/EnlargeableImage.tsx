"use client";

import Image from "next/image";
import { CSSProperties, useRef, useState } from "react";

interface EnlargeableImageProps {
  src: string;
  alt: string;
  sizes: string;
  objectFit: CSSProperties["objectFit"];
  priority: boolean;
  unoptimized: boolean;
}

export function EnlargeableImage({
  src,
  alt,
  sizes,
  objectFit,
  priority,
  unoptimized,
}: EnlargeableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Enlarge ${alt || "image"}`}
        style={{ position: "absolute", inset: 0, border: 0, padding: 0, background: "none" }}
      >
        <Image
          src={src}
          alt={alt}
          priority={priority}
          sizes={sizes}
          unoptimized={unoptimized}
          fill
          style={{ objectFit }}
        />
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        aria-label={alt || "Enlarged image"}
        style={{
          width: "100vw",
          height: "100vh",
          maxWidth: "none",
          maxHeight: "none",
          padding: "5vh 5vw",
          border: 0,
          background: "rgba(0, 0, 0, 0.9)",
        }}
      >
        {isOpen && (
          <div style={{ position: "relative", width: "90vw", height: "90vh" }}>
            <Image
              src={src}
              alt={alt}
              fill
              sizes="90vw"
              unoptimized={unoptimized}
              style={{ objectFit: "contain" }}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
