'use client';

import React, { useState } from 'react';
import Image from 'next/image';

/**
 * Design page gallery: large installed view with a texture close-up
 * switch. Photos always come from the design's own data entry.
 */
export default function DesignGallery({
  installedImage,
  installedAlt,
  textureImage,
  textureAlt,
  caption,
}: {
  installedImage?: string;
  installedAlt: string;
  textureImage: string;
  textureAlt: string;
  caption: string;
}) {
  const [view, setView] = useState<'installed' | 'texture'>(
    installedImage ? 'installed' : 'texture'
  );
  const showInstalled = view === 'installed' && installedImage;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-stone-200 dark:bg-stone-900">
        <Image
          src={showInstalled ? (installedImage as string) : textureImage}
          alt={showInstalled ? installedAlt : textureAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex items-center gap-6 mt-4 text-sm font-semibold">
        {installedImage && (
          <button
            type="button"
            onClick={() => setView('installed')}
            className={
              view === 'installed'
                ? 'text-amber-600 dark:text-amber-500 border-b-2 border-amber-500 pb-1'
                : 'text-stone-500 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 pb-1 border-b-2 border-transparent'
            }
          >
            Installed View
          </button>
        )}
        <button
          type="button"
          onClick={() => setView('texture')}
          className={
            view === 'texture'
              ? 'text-amber-600 dark:text-amber-500 border-b-2 border-amber-500 pb-1'
              : 'text-stone-500 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 pb-1 border-b-2 border-transparent'
          }
        >
          Texture Close-Up
        </button>
      </div>

      {installedImage && (
        <button
          type="button"
          onClick={() => setView(view === 'installed' ? 'texture' : 'installed')}
          className="relative block w-full aspect-[16/9] overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-900 mt-4 text-left"
          aria-label="Switch between installed view and texture close-up"
        >
          <Image
            src={view === 'installed' ? textureImage : installedImage}
            alt={view === 'installed' ? textureAlt : installedAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </button>
      )}

      <p className="text-stone-500 dark:text-stone-500 text-xs mt-2">{caption}</p>
    </div>
  );
}
