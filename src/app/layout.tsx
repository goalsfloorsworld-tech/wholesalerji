import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wholesale Wall Panels, Artificial Grass & SPC Flooring | Manufacturer & Supplier India | WholesalerJi",
  description: "Direct manufacturer and wholesale supplier of wall panels from ₹499/piece (MOQ 50 boxes), designer artificial grass and SPC flooring across India. Mill-direct pricing and pan-India dispatch for dealers, distributors, contractors, architects and builders.",
  metadataBase: new URL("https://wholesalerji.com"),
  alternates: {
    canonical: 'https://wholesalerji.com',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Wholesale Wall Panels, Artificial Grass & SPC Flooring | Manufacturer & Supplier India | WholesalerJi",
    description: "Direct manufacturer and wholesale supplier of architectural wall panels, designer artificial grass, and rigid core SPC flooring across India. Mill-direct pricing and pan-India project dispatch.",
    url: "https://wholesalerji.com",
    siteName: "WholesalerJi",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/assets/home-image.jpg", width: 1200, height: 630, alt: "WholesalerJi wholesale wall panels, artificial grass and SPC flooring India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wholesale Wall Panels, Artificial Grass & SPC Flooring | Manufacturer & Supplier India | WholesalerJi",
    description: "Direct manufacturer and wholesale supplier across India. Mill-direct pricing and pan-India project dispatch for dealers, distributors, builders and contractors.",
    images: ["/assets/home-image.jpg"],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  other: {
    'p:domain_verify': '8bfd9be486024768e680281af3d52bea',
  },
};

import { ThemeProvider } from "@/components/ThemeProvider";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var hex = localStorage.getItem('custom-theme-color') || '#ef4444';
                  var r = parseInt(hex.slice(1, 3), 16);
                  var g = parseInt(hex.slice(3, 5), 16);
                  var b = parseInt(hex.slice(5, 7), 16);
                  function adjustColor(factor) {
                    var nr = factor > 0 ? Math.min(255, r + (255 - r) * factor) : Math.max(0, r + r * factor);
                    var ng = factor > 0 ? Math.min(255, g + (255 - g) * factor) : Math.max(0, g + g * factor);
                    var nb = factor > 0 ? Math.min(255, b + (255 - b) * factor) : Math.max(0, b + b * factor);
                    return '#' + Math.round(nr).toString(16).padStart(2, '0') + Math.round(ng).toString(16).padStart(2, '0') + Math.round(nb).toString(16).padStart(2, '0');
                  }
                  var root = document.documentElement;
                  root.style.setProperty('--color-amber-500', hex);
                  root.style.setProperty('--color-amber-400', adjustColor(0.15));
                  root.style.setProperty('--color-amber-300', adjustColor(0.30));
                  root.style.setProperty('--color-amber-600', adjustColor(-0.15));
                  root.style.setProperty('--color-amber-700', adjustColor(-0.30));
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://wholesalerji.com/#organization",
              "name": "WholesalerJi",
              "url": "https://wholesalerji.com",
              "logo": "https://wholesalerji.com/assets/wholesalerji-logo.png",
              "telephone": "+91 92174 00163",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91 92174 00163",
                "contactType": "sales",
                "areaServed": "IN",
                "availableLanguage": ["en", "hi"]
              },
              "description": "Direct manufacturer and wholesale supplier of architectural wall panels, designer artificial grass, and rigid core SPC flooring across India.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Pro No 143, Village Nathupur, Aswar Mohalla",
                "addressLocality": "Gurugram",
                "addressRegion": "Haryana",
                "postalCode": "122002",
                "addressCountry": "IN"
              },
              "areaServed": {
                "@type": "Country",
                "name": "India"
              },
              "sameAs": [
                "https://www.exportersindia.com/wholesalerji/",
                "https://www.crunchbase.com/organization/wholesalerji",
                "https://www.pinterest.com/wholesalerjimarketing/",
                "https://www.facebook.com/profile.php?id=61596364530640"
              ],
              "knowsAbout": [
                "Wall Panels in India",
                "Wall Panel Manufacturer in India",
                "Artificial Grass Manufacturer in India",
                "Designer Grass Wholesale",
                "SPC Flooring Manufacturer in India",
                "Stone Plastic Composite Rigid Core Flooring"
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://wholesalerji.com/#website",
              "name": "WholesalerJi",
              "url": "https://wholesalerji.com",
              "publisher": { "@id": "https://wholesalerji.com/#organization" },
              "inLanguage": "en-IN"
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans transition-colors duration-300">
        {/* Google Analytics (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-MCQ51L27M4"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-MCQ51L27M4');
          `}
        </Script>
        <Script
          id="ga4-lead-tracking"
          strategy="afterInteractive"
        >
          {`
            (function () {
              if (window.__wjLeadTracking) return;
              window.__wjLeadTracking = true;
              function send(name, method) {
                if (typeof window.gtag !== 'function') return;
                window.gtag('event', name, { method: method, page_path: window.location.pathname });
                window.gtag('event', 'generate_lead', { method: method, page_path: window.location.pathname });
              }
              document.addEventListener('click', function (e) {
                var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
                if (!a) return;
                var href = a.getAttribute('href') || '';
                if (href.indexOf('wa.me/') !== -1) send('whatsapp_click', 'whatsapp');
                else if (href.indexOf('tel:') === 0) send('call_click', 'call');
              }, true);
              document.addEventListener('submit', function () {
                send('form_submit', 'form');
              }, true);
            })();
          `}
        </Script>

        <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true}>
          <div className="flex-1 flex flex-col">
            {children}
          </div>
          <Footer />
          <FloatingWhatsApp />
        </ThemeProvider>
      </body>
    </html>
  );
}
