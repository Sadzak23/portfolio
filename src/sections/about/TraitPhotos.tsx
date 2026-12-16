"use client";

import { useState, type FC } from "react";
import Image from "next/image";

type Photo = { src: string; alt: string };

/**
 * A small stack of printed photos: the top one is in focus, the rest peek out
 * behind it. Clicking (or Enter/Space) sends the top photo to the back.
 */
export const TraitPhotos: FC<{ photos: Photo[]; label: string }> = ({
  photos,
  label,
}) => {
  const [active, setActive] = useState(0);
  const count = photos.length;

  if (count === 0) return <div className="trait__media trait__media--empty" aria-hidden />;

  const stack = (
    <div className="photo-stack" data-count={count}>
      {photos.map((p, i) => {
        // 0 = on top, 1 = right behind it, ...
        const depth = (i - active + count) % count;
        return (
          <div
            key={p.src}
            className="photo-stack__item"
            data-depth={depth}
            aria-hidden={depth !== 0}
          >
            <Image
              src={p.src}
              alt={depth === 0 ? p.alt : ""}
              width={480}
              height={320}
              sizes="(min-width: 1024px) 320px, 100vw"
            />
          </div>
        );
      })}
    </div>
  );

  if (count === 1) return <div className="trait__media">{stack}</div>;

  return (
    <button
      type="button"
      className="trait__media trait__media--stack"
      onClick={() => setActive((a) => (a + 1) % count)}
      aria-label={`${label}: show next photo, ${active + 1} of ${count}`}
    >
      {stack}
      <span className="photo-stack__count" aria-hidden>
        {active + 1}/{count}
      </span>
    </button>
  );
};
