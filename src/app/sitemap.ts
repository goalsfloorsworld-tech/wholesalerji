import { MetadataRoute } from 'next';
import dns from 'dns';
import { normalizeWordPressImageUrl } from '@/lib/wordpress';
import { ALL_GALLERY_ITEMS } from '@/data/galleryData';
import {
  PRIMO_WALL_PANELS,
  ELITE_WALL_PANELS,
  PRIMO_FLUTED_WALL_PANELS,
  ELITE_FLUTED_WALL_PANELS,
  CONTOUR_WALL_PANELS,
} from '@/data/wallPanelsData';
import { ALL_ARTIFICIAL_GRASS } from '@/data/artificialGrassData';
import { VERSASHEET_DESIGNS } from '@/data/versasheetData';
import { toAbsoluteImageUrl } from '@/lib/imageUtils';
import type { PanelProduct } from '@/data/types';
import { ALL_DESIGNS } from '@/data/designs/designCatalog';

try {
  dns.setDefaultResultOrder('ipv4first');
} catch {}

// Ensure the sitemap is dynamically generated on every request with no ISR caching delay
export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Module-level in-memory cache to handle transient WordPress API timeouts without manual file editing
let cachedBlogEntries: MetadataRoute.Sitemap = [];

interface WordPressSitemapPost {
  slug: string;
  modified?: string;
  _embedded?: {
    'wp:featuredmedia'?: { source_url?: string }[];
  };
}

/**
 * Fetches all published posts from the WordPress REST API, handling pagination automatically.
 */
async function fetchAllWordPressPosts(wpUrl: string): Promise<WordPressSitemapPost[]> {
  const perPage = 100;
  const allPosts: WordPressSitemapPost[] = [];

  const firstRes = await fetch(
    `${wpUrl}/wp-json/wp/v2/posts?per_page=${perPage}&page=1&_embed=wp:featuredmedia&_fields=slug,modified,_links,_embedded`,
    {
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    }
  );

  if (!firstRes.ok) {
    throw new Error(`WordPress API returned HTTP ${firstRes.status} for page 1`);
  }

  const firstBatch = await firstRes.json();
  if (!Array.isArray(firstBatch)) {
    throw new Error('WordPress API response for page 1 is not an array');
  }
  allPosts.push(...firstBatch);

  const totalPages = parseInt(firstRes.headers.get('x-wp-totalpages') || '1', 10);

  if (totalPages > 1) {
    const remainingPages = Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
    const results = await Promise.all(
      remainingPages.map(async (p) => {
        const res = await fetch(
          `${wpUrl}/wp-json/wp/v2/posts?per_page=${perPage}&page=${p}&_embed=wp:featuredmedia&_fields=slug,modified,_links,_embedded`,
          {
            cache: 'no-store',
            signal: AbortSignal.timeout(12000),
          }
        );
        if (!res.ok) {
          throw new Error(`WordPress API returned HTTP ${res.status} for page ${p}`);
        }
        const data = await res.json();
        return Array.isArray(data) ? data : [];
      })
    );
    for (const batch of results) {
      allPosts.push(...batch);
    }
  }

  return allPosts;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://wholesalerji.com';

  const collectPanelImages = (panels: PanelProduct[]): string[] => {
    const urls = new Set<string>();
    for (const p of panels) {
      if (p.imageUrl) urls.add(toAbsoluteImageUrl(p.imageUrl, baseUrl));
      if (p.installedImage) urls.add(toAbsoluteImageUrl(p.installedImage, baseUrl));
    }
    return Array.from(urls);
  };

  const PAGE_IMAGES: Record<string, string[]> = {
    '': [
      `${baseUrl}/images/dcezlxt8r/f_auto,q_auto/v1772477069/Imageclad_Premium_Wpc_Louvers.png`,
      `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1790908763/GF-401_installed_image_in_hall.png`,
      `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1790929841/FP-702_installed_image_in_room.jpg`,
      `${baseUrl}/images/dcezlxt8r/f_auto,q_auto/Fluted_Panel_FP_-_714.png`,
      `${baseUrl}/images/dcezlxt8r/f_auto,q_auto/v1796216562/contour-windsor-oak-installed.jpg`,
      `${baseUrl}/assets/home-image.jpg`,
    ],
    '/about': [
      `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1791631443/Umesh_Kumar.jpg`,
      `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1791647297/shakti_ftn_ceo_of_goalsfloors_and_wholesalerji.png`,
    ],
    '/contact': [
      `${baseUrl}/assets/wholesalerji-logo.png`,
    ],
    '/blog': [
      'https://blog.wholesalerji.com/wp-content/uploads/2026/11/01-featured-fluted-tv-wall.jpg',
    ],
    '/wall-panels': [
      `${baseUrl}/images/dcezlxt8r/f_auto,q_auto/v1776780203/Primo_GF-301_Pvc_Panel_Goals_Floors.png`,
      `${baseUrl}/images/dcezlxt8r/f_auto,q_auto/v1776777064/GF-401_Premium_Pvc_Panel_In_Gurgaon.png`,
      `${baseUrl}/images/dcezlxt8r/f_auto,q_auto/v1796215348/contour-bronze-jute.jpg`,
    ],
    '/wall-panels/primo': collectPanelImages(PRIMO_WALL_PANELS),
    '/wall-panels/elite': collectPanelImages(ELITE_WALL_PANELS),
    '/wall-panels/primo-fluted': collectPanelImages(PRIMO_FLUTED_WALL_PANELS),
    '/wall-panels/elite-fluted': collectPanelImages(ELITE_FLUTED_WALL_PANELS),
    '/wall-panels/contour': collectPanelImages(CONTOUR_WALL_PANELS),
    '/wall-panels-gallery': Array.from(
      new Set(ALL_GALLERY_ITEMS.map((item) => toAbsoluteImageUrl(item.imageUrl, baseUrl)))
    ),
    '/artificial-grass': Array.from(
      new Set([
        ...ALL_ARTIFICIAL_GRASS.map((g) => toAbsoluteImageUrl(g.image, baseUrl)),
        `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1792835887/leaf_grass_at_balcony.jpg`,
        `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1792835887/balcony_after_turf.jpg`,
      ])
    ),
    '/spc-flooring': [
      `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1792831449/spc_layers_diagram.jpg`,
      `${baseUrl}/images/dcezlxt8r/f_auto,q_auto/v1775452465/G-F_SPC_295.jpg`,
      `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1792831101/spc-flooring-295-natural-warm-oak-installed-wholesalerji-gurgaon.jpg`,
      `${baseUrl}/images/def2qsxjg/f_auto,q_auto/v1792831480/spc_installed_home.jpg`,
    ],
    '/wall-panels/versasheet': Array.from(
      new Set(
        VERSASHEET_DESIGNS.flatMap((d) => [
          toAbsoluteImageUrl(d.installedImage, baseUrl),
          toAbsoluteImageUrl(d.productImage, baseUrl),
        ])
      )
    ),
  };

  // Update this date whenever site pages change, so Google recrawls changed pages.
  const siteLastModified = new Date('2027-01-02');

  const staticRoutes = [
    '',
    '/about',
    '/contact',
    '/blog',
    '/wall-panels',
    '/wall-panels-gallery',
    '/artificial-grass',
    '/spc-flooring',
    '/wall-panels/primo',
    '/wall-panels/elite',
    '/wall-panels/primo-fluted',
    '/wall-panels/elite-fluted',
    '/wall-panels/contour',
    '/wall-panels/versasheet',
    '/wall-panel-supplier-india',
    '/designs',
  ];

  const highPriorityRoutes = new Set([
    '/wall-panels',
    '/wall-panels-gallery',
    '/artificial-grass',
    '/spc-flooring',
    '/wall-panels/primo',
    '/wall-panels/elite',
    '/wall-panels/primo-fluted',
    '/wall-panels/elite-fluted',
    '/wall-panels/contour',
    '/wall-panels/versasheet',
    '/designs',
    '/wall-panel-supplier-india',
  ]);

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: siteLastModified,
    changeFrequency:
      route === '' || highPriorityRoutes.has(route) ? 'weekly' : 'monthly',
    priority:
      route === '' ? 1.0 : highPriorityRoutes.has(route) ? 0.9 : 0.8,
    images: PAGE_IMAGES[route] || [],
  }));

  const designEntries: MetadataRoute.Sitemap = ALL_DESIGNS.map((d) => ({
    url: `${baseUrl}${d.href}`,
    lastModified: siteLastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
    images: [d.installedImage, d.image]
      .filter((img): img is string => Boolean(img))
      .map((img) => toAbsoluteImageUrl(img, baseUrl)),
  }));

  // Fetch all published articles directly from WordPress REST API
  try {
    const wpUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://blog.wholesalerji.com';
    const posts = await fetchAllWordPressPosts(wpUrl);

    if (Array.isArray(posts) && posts.length > 0) {
      const blogEntries: MetadataRoute.Sitemap = posts.map((post) => {
        const rawFeatured = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
        const featuredImage = normalizeWordPressImageUrl(rawFeatured);
        return {
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: post.modified ? new Date(post.modified) : new Date(),
          changeFrequency: 'weekly',
          priority: 0.8,
          images: featuredImage ? [featuredImage] : [],
        };
      });

      // Update in-memory cache with the fresh entries
      cachedBlogEntries = blogEntries;
      return [...staticEntries, ...designEntries, ...blogEntries];
    }
  } catch (error) {
    console.error('[Sitemap] Error fetching live blog posts from WordPress REST API:', error);
    if (cachedBlogEntries.length > 0) {
      console.warn(`[Sitemap] Serving ${cachedBlogEntries.length} cached blog posts from previous successful fetch.`);
      return [...staticEntries, ...designEntries, ...cachedBlogEntries];
    }
  }

  // If WordPress API is unavailable and no cache exists, return static entries safely
  return [...staticEntries, ...designEntries];
}
