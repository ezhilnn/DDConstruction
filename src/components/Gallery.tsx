"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/data/site";
export function Gallery({
  images,
  captions,
  title,
}: {
  images: string[];
  captions: string[];
  title: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const close = () => dialog.current?.close();
  const move = (n: number) =>
    setActive((i) =>
      i === null ? i : (i + n + images.length) % images.length,
    );
  useEffect(() => {
    if (active === null) dialog.current?.close();
    else if (!dialog.current?.open) dialog.current?.showModal();
  }, [active]);
  return (
    <>
      <div className="gallery-grid">
        {images.map((src, i) => (
          <button
            className="gallery-thumb"
            key={src}
            onClick={(e) => {
              returnFocus.current = e.currentTarget;
              setActive(i);
            }}
            aria-label={`Open ${captions[i]} image`}
          >
            <Image
              src={withBasePath(src)}
              alt={`${title} — ${captions[i]}`}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
            />
            <span>View image ↗</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${title} project gallery`}
        onClose={() => {
          setActive(null);
          returnFocus.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.changedTouches[0]?.screenX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx =
            (e.changedTouches[0]?.screenX ?? touchX.current) - touchX.current;
          if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {active !== null && (
          <>
            <button
              className="lightbox-close"
              onClick={close}
              aria-label="Close gallery"
            >
              ×
            </button>
            <button
              className="lightbox-arrow prev"
              onClick={() => move(-1)}
              aria-label="Previous image"
            >
              ←
            </button>
            <figure>
              <div className="lightbox-image">
                <Image
                  src={withBasePath(images[active])}
                  alt={`${title} — ${captions[active]}`}
                  fill
                  sizes="90vw"
                  priority
                />
              </div>
              <figcaption>
                {captions[active]}{" "}
                <span>
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
            <button
              className="lightbox-arrow next"
              onClick={() => move(1)}
              aria-label="Next image"
            >
              →
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
