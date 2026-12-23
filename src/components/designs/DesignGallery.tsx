'use client';

import React, { useState } from 'react';
import Image from 'next/image';

/**
 * Design page gallery, matching the approved Space concept exactly:
 * ONE large photo (4/3, 20px radius) and small thumbnails below it
 * (128x86, 12px radius). Clicking a thumbnail swaps the main photo.
 * Photos always come from the design's own data entry.
 */
export default function DesignGallery({
  installedImage,
  installedAlt,
  textureImage,
  textureAlt,
}: {
  installedImage?: string;
  installedAlt: string;
  textureImage: string;
  textureAlt: string;
}) {
  const [view, setView] = useState<'installed' | 'texture'>(
    installedImage ? 'installed' : 'texture'
  );
  const showInstalled = view === 'installed' && installedImage;

  const thumbs: {
    key: 'installed' | 'texture';
    label: string;
    src: string;
    alt: string;
  }[] = [
    ...(installedImage
      ? [{ key: 'installed' as const, label: 'Installed', src: installedImage, alt: installedAlt }]
      : []),
    { key: 'texture' as const, label: 'Texture', src: textureImage, alt: textureAlt },
  ];

  return (
    <div className="min-w-0">
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-[20px] ${
          showInstalled ? 'bg-stone-100 dark:bg-stone-900' : 'bg-white dark:bg-stone-900 p-3 sm:p-5'
        }`}
      >
        <Image
          src={showInstalled ? (installedImage as string) : textureImage}
          alt={showInstalled ? installedAlt : textureAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className={
            showInstalled
              ? 'object-cover rounded-[20px]'
              : 'object-contain object-center rounded-[16px]'
          }
        />
      </div>

      <div className="flex gap-3.5 mt-3.5">
        {thumbs.map((t) => {
          const isTextureThumb = t.key === 'texture';
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setView(t.key)}
              aria-pressed={view === t.key}
              className="w-[104px] sm:w-32 text-left shrink-0"
            >
              <span
                className={`relative block w-[104px] h-[70px] sm:w-32 sm:h-[86px] overflow-hidden rounded-xl ${
                  isTextureThumb ? 'bg-white dark:bg-stone-900' : 'bg-stone-100 dark:bg-stone-900'
                }`}
              >
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="128px"
                  className={`${
                    isTextureThumb ? 'object-contain p-1' : 'object-cover'
                  } rounded-xl transition-opacity duration-200 ${
                    view === t.key
                      ? 'opacity-100 outline-2 outline-amber-500 -outline-offset-2'
                      : 'opacity-75'
                  }`}
                />
              </span>
              <span
                className={`block mt-[7px] text-xs tracking-[0.06em] uppercase ${
                  view === t.key
                    ? 'text-stone-900 dark:text-stone-100 font-semibold'
                    : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
