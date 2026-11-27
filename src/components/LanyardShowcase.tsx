"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TbHandGrab, TbRefresh, TbRotate360 } from "react-icons/tb";

import styles from "./LanyardShowcase.module.scss";

type Rotation = { x: number; y: number; z: number };

const initialRotation: Rotation = { x: -4, y: -8, z: -1 };

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function isBackVisible(rotation: number) {
  const normalized = ((rotation % 360) + 360) % 360;
  return normalized > 90 && normalized < 270;
}

export function LanyardShowcase() {
  const [rotation, setRotation] = useState<Rotation>(initialRotation);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ pointerId: number; x: number; y: number; rotation: Rotation } | null>(null);
  const pendingRotation = useRef<Rotation | null>(null);
  const animationFrame = useRef<number | null>(null);
  const showingBack = isBackVisible(rotation.y);

  useEffect(() => () => {
    if (animationFrame.current !== null) cancelAnimationFrame(animationFrame.current);
  }, []);

  const queueRotation = (nextRotation: Rotation) => {
    pendingRotation.current = nextRotation;
    if (animationFrame.current !== null) return;

    animationFrame.current = requestAnimationFrame(() => {
      if (pendingRotation.current) setRotation(pendingRotation.current);
      pendingRotation.current = null;
      animationFrame.current = null;
    });
  };

  const rotateCard = (x: number, y: number) => {
    setRotation((current) => ({ ...current, x: clamp(current.x + x, -30, 30), y: current.y + y }));
  };

  const flipCard = () => setRotation((current) => ({ ...current, y: current.y + 180 }));
  const resetCard = () => setRotation(initialRotation);

  return (
    <div className={styles.showcase}>
      <div
        className={`${styles.stage} ${dragging ? styles.dragging : ""}`}
        role="group"
        tabIndex={0}
        aria-label="Interactive Telkom lanyard. Drag to rotate, press Enter to flip, or use the arrow keys to adjust the angle."
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); rotateCard(0, -12); }
          if (event.key === "ArrowRight") { event.preventDefault(); rotateCard(0, 12); }
          if (event.key === "ArrowUp") { event.preventDefault(); rotateCard(-6, 0); }
          if (event.key === "ArrowDown") { event.preventDefault(); rotateCard(6, 0); }
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); flipCard(); }
          if (event.key.toLowerCase() === "r") resetCard();
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, rotation };
          setDragging(true);
        }}
        onPointerMove={(event) => {
          if (!drag.current || drag.current.pointerId !== event.pointerId) return;
          const deltaX = event.clientX - drag.current.x;
          const deltaY = event.clientY - drag.current.y;
          queueRotation({
            x: clamp(drag.current.rotation.x - deltaY * 0.14, -24, 24),
            y: drag.current.rotation.y + deltaX * 0.25,
            z: clamp(drag.current.rotation.z + deltaX * 0.007, -3, 3),
          });
        }}
        onPointerUp={(event) => {
          if (drag.current?.pointerId === event.pointerId) drag.current = null;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          setDragging(false);
        }}
        onPointerCancel={() => { drag.current = null; setDragging(false); }}
        onLostPointerCapture={() => { drag.current = null; setDragging(false); }}
      >
        <div className={styles.artifact}>
          <div
            className={styles.assembly}
            style={{
              "--rotate-x": `${rotation.x}deg`,
              "--rotate-y": `${rotation.y}deg`,
              "--rotate-z": `${rotation.z}deg`,
            } as React.CSSProperties}
          >
            <svg className={styles.strap} viewBox="0 0 420 390" aria-hidden="true">
              <defs>
                <linearGradient id="lanyard-red" x1="0" x2="1">
                  <stop offset="0" stopColor="#8f0712" />
                  <stop offset=".48" stopColor="#ed1b2f" />
                  <stop offset="1" stopColor="#ad0a17" />
                </linearGradient>
              </defs>
              <path d="M72 8 C76 112 112 222 204 326" />
              <path d="M348 8 C344 112 308 222 216 326" />
              <path className={styles.strapHighlight} d="M78 9 C84 112 119 218 207 320" />
              <path className={styles.strapHighlight} d="M342 9 C336 112 301 218 213 320" />
            </svg>
            <div className={styles.clip}><span /></div>
            <div className={styles.card}>
              <div className={`${styles.face} ${styles.front}`}>
                <Image src="/images/lanyard/telkom-intern-badge-front.webp" alt="Front of a Telkom intern identity card" width={900} height={1200} draggable={false} priority={false} />
              </div>
              <div className={`${styles.face} ${styles.back}`}>
                <Image src="/images/lanyard/telkom-intern-badge-back.webp" alt="Back of the Telkom intern identity card with BISA values" width={900} height={1200} draggable={false} priority={false} />
              </div>
            </div>
          </div>
        </div>
        <span className={styles.grabHint} aria-hidden="true"><TbHandGrab /> Drag to lift and rotate</span>
      </div>

      <div className={styles.controls}>
        <button type="button" onClick={flipCard}><TbRotate360 aria-hidden="true" /> Flip card</button>
        <button type="button" onClick={resetCard}><TbRefresh aria-hidden="true" /> Reset</button>
        <span className={styles.side} aria-live="polite">{showingBack ? "Back side" : "Front side"}</span>
      </div>
    </div>
  );
}
