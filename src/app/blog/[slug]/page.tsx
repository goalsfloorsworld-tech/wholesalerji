import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { getPostBySlug, getPosts, normalizeWordPressImageUrl, cleanWordPressText } from '@/lib/wordpress';
import DOMPurify from 'isomorphic-dompurify';
import type { Metadata, ResolvingMetadata } from 'next';

// Ensure any target="_blank" links are secure
DOMPurify.addHook('afterSanitizeAttributes', function (node) {
  if ('target' in node && node.getAttribute('target') === '_blank') {
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found | WholesalerJi',
    };
  }

  // Clean HTML tags and decode HTML entities from title and excerpt
  const plainTitle = cleanWordPressText(post.title?.rendered) || 'Architectural Insights';
  const plainDescription = cleanWordPressText(post.excerpt?.rendered) || 'Read the latest architectural and material insights from WholesalerJi.';
  const rawImageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const imageUrl = normalizeWordPressImageUrl(rawImageUrl);
  const canonicalUrl = `https://wholesalerji.com/blog/${post.slug}`;

  return {
    title: `${plainTitle} | WholesalerJi Blog`,
    description: plainDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: plainTitle,
      description: plainDescription,
      url: canonicalUrl,
      siteName: 'WholesalerJi',
      locale: 'en_IN',
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.modified,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              alt: plainTitle,
              width: 1200,
              height: 630,
            },
          ]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: plainTitle,
      description: plainDescription,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}


// Category-aware CTA: the CTA goes to the category page the blog is about.
function blogCategoryCta(category: string, slug: string, title: string) {
  const hay = `${category} ${slug} ${title}`.toLowerCase();
  if (/(spc|flooring|laminate|plank)/.test(hay)) {
    return {
      heading: 'SPC flooring wholesale rate chahiye?',
      text: '15 SPC designs from ₹180/sq.ft, with pan-India dispatch for bulk and project quantities.',
      href: '/spc-flooring',
      label: 'View SPC Flooring Wholesale',
    };
  }
  if (/(grass|turf|lawn|balcony)/.test(hay)) {
    return {
      heading: 'Artificial grass wholesale rate chahiye?',
      text: 'Designer and standard artificial grass from ₹45/sq.ft, roll-wise MOQ with pan-India dispatch.',
      href: '/artificial-grass',
      label: 'View Artificial Grass Wholesale',
    };
  }
  return {
    heading: 'Wall panel wholesale rate chahiye?',
    text: 'Primo PVC ₹499/piece, Elite marble-look PVC ₹549 and fluted WPC ₹599/piece — for dealers and project buyers.',
    href: '/wall-panels',
    label: 'View Wall Panels Wholesale',
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const rawImageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const imageUrl = normalizeWordPressImageUrl(rawImageUrl);
  const authorName = post._embedded?.author?.[0]?.name || 'WholesalerJi Editorial';
  let category = post._embedded?.['wp:term']?.[0]?.[0]?.name;
  if (!category || category.toLowerCase() === 'uncategorized') category = '';
  const date = new Date(post.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const plainDescription = cleanWordPressText(post.excerpt?.rendered);
  const plainTitle = cleanWordPressText(post.title?.rendered);
  const cta = blogCategoryCta(category, post.slug, plainTitle);

  // Related posts: same category first, then latest; 3 posts excluding the current one.
  let relatedPosts: any[] = [];
  try {
    const { posts: recentPosts } = await getPosts(1, 12);
    const others = (recentPosts || []).filter((rp: any) => rp.slug !== post.slug);
    const sameCategory = others.filter(
      (rp: any) => (rp._embedded?.['wp:term']?.[0]?.[0]?.name || '') === category && category
    );
    relatedPosts = [...sameCategory, ...others.filter((rp: any) => !sameCategory.includes(rp))].slice(0, 3);
  } catch {
    relatedPosts = [];
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: plainTitle,
    description: plainDescription,
    image: imageUrl ? [imageUrl] : [],
    datePublished: post.date,
    dateModified: post.modified,
    author: [{
      '@type': 'Person',
      name: authorName,
    }],
    publisher: {
      '@type': 'Organization',
      name: 'WholesalerJi',
      url: 'https://wholesalerji.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://wholesalerji.com/assets/wholesalerji-logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://wholesalerji.com/blog/${post.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col selection:bg-amber-500 selection:text-stone-950 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar currentPath="/blog" />
      
      <main className="flex-1 flex flex-col pt-10 pb-20 relative overflow-hidden">
        
        {/* Ambient Warm Lights */}
        <div className="fixed top-1/4 left-0 w-[500px] h-[500px] bg-amber-500/20 dark:bg-amber-500/10 rounded-full blur-[100px] -translate-x-1/2 pointer-events-none z-0" />
        <div className="fixed top-1/4 right-0 w-[500px] h-[500px] bg-amber-500/20 dark:bg-amber-500/10 rounded-full blur-[100px] translate-x-1/2 pointer-events-none z-0" />

        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-24 pt-8 relative z-10 mb-8">
          <Link href="/blog" className="text-sm font-semibold text-amber-500 hover:text-amber-600 transition-colors inline-flex items-center gap-2">
            <span>←</span> Back to Knowledge Hub
          </Link>
        </div>

        <article className="max-w-4xl mx-auto w-full px-4 sm:px-8 lg:px-12 relative z-10">
          
          <div className="mb-8">
            {category && (
              <span className="uppercase tracking-widest text-amber-600 dark:text-amber-400 text-sm font-bold block mb-4">
                {category}
              </span>
            )}
            <h1 
              className="text-3xl md:text-4xl lg:text-5xl font-black text-stone-900 dark:text-white tracking-tight leading-tight mb-6"
              dangerouslySetInnerHTML={{ __html: post.title.rendered }}
            />
            <div className="flex items-center gap-2 text-sm font-medium text-stone-500 mb-8">
              <time>{date}</time>
              <span>•</span>
              <span>WholesalerJi Expert</span>
            </div>
          </div>

          {imageUrl && (
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-12 shadow-xl bg-stone-200 dark:bg-stone-900">
              <Image
                src={imageUrl}
                alt={plainTitle}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}

          <div className="prose prose-lg md:prose-xl prose-stone dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-amber-600 dark:prose-a:text-amber-500 hover:prose-a:text-amber-500 prose-img:rounded-xl prose-img:w-full prose-img:object-cover">
            {/* 
              Render sanitized WordPress content.
              Global CSS handles styling via Tailwind typography plugin (prose).
            */}
            <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize((post.content.rendered || '').replace(/https?:\/\/blog\.goalsfloors\.com/gi, 'https://blog.wholesalerji.com'), { ADD_ATTR: ['target'] }) }} />
          </div>

        </article>

        <section className="max-w-4xl mx-auto w-full px-4 sm:px-8 lg:px-12 mt-20 pt-12 border-t border-stone-200 dark:border-stone-800 text-center">
          <h3 className="text-2xl font-bold mb-3">{cta.heading}</h3>
          <p className="text-stone-500 dark:text-stone-400 mb-6">{cta.text}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href={cta.href}
              className="inline-block px-8 py-4 rounded-full bg-amber-500 text-stone-950 font-bold text-sm hover:bg-amber-400 transition-colors shadow-lg"
            >
              {cta.label}
            </Link>
            <a
              href="https://wa.me/919217400163"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-full border border-stone-300 dark:border-stone-700 font-bold text-sm hover:border-amber-500 hover:text-amber-500 transition-colors"
            >
              WhatsApp +91 92174 00163
            </a>
          </div>
        </section>

        {relatedPosts.length > 0 && (
          <section className="max-w-6xl mx-auto w-full px-4 sm:px-8 lg:px-12 mt-16">
            <h3 className="text-2xl font-bold mb-6">Related Articles</h3>
            <div className="grid md:grid-cols-3 gap-5">
              {relatedPosts.map((rp: any) => {
                const rpContentImage = rp.content?.rendered?.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
                const rpImage = normalizeWordPressImageUrl(rp._embedded?.['wp:featuredmedia']?.[0]?.source_url || rpContentImage);
                const rpTitle = cleanWordPressText(rp.title?.rendered);
                return (
                  <Link
                    key={rp.slug}
                    href={`/blog/${rp.slug}`}
                    className="group rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-amber-500/60 transition-colors"
                  >
                    {rpImage && (
                      <div className="relative aspect-video bg-stone-200 dark:bg-stone-800">
                        <Image src={rpImage} alt={rpTitle} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                    )}
                    <div className="p-5">
                      <p className="font-bold leading-snug line-clamp-2">{rpTitle}</p>
                      <p className="text-amber-500 font-semibold text-sm mt-2">Read Article →</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
