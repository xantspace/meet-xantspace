import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/ui/nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://meet-xantspace.vercel.app'),
  title: {
    default: 'Pleasant Johnson | XantSpace — Full Stack Developer & Tech Educator',
    template: '%s | XantSpace',
  },
  description:
    'Pleasant Johnson is a full-stack developer and tech educator from Aba, Nigeria. Shipped 5+ live products including Ariaria Marketplace, trained 400+ students via XantAcademy, and specializes in Django, React, and PostgreSQL.',
  keywords: [
    'Pleasant Johnson',
    'XantSpace',
    'Full Stack Developer',
    'Django Developer',
    'React Developer',
    'Tech Educator',
    'Nigeria Developer',
    'Ariaria Marketplace',
    'XantAcademy',
    'Web Developer Aba Nigeria',
    'Portfolio',
  ],
  authors: [{ name: 'Pleasant Johnson', url: 'https://meet-xantspace.vercel.app' }],
  creator: 'Pleasant Johnson',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://meet-xantspace.vercel.app',
    siteName: 'XantSpace',
    title: 'Pleasant Johnson | XantSpace — Full Stack Developer & Tech Educator',
    description:
      'Full-stack developer from Aba, Nigeria. Built Ariaria Marketplace, trained 400+ students, ships real products with Django, React & PostgreSQL.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'XantSpace — Pleasant Johnson Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pleasant Johnson | XantSpace',
    description:
      'Full-stack developer & tech educator from Aba, Nigeria. Ships real products, trains real people.',
    images: ['/og-image.png'],
    creator: '@xantspace',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
  alternates: {
    canonical: 'https://meet-xantspace.vercel.app',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Pleasant Johnson',
              url: 'https://meet-xantspace.vercel.app',
              sameAs: [
                'https://github.com/xantspace',
                'https://www.linkedin.com/in/pleasant-johnson-49a167396/',
              ],
              jobTitle: 'Full Stack Developer & Tech Educator',
              worksFor: {
                '@type': 'Organization',
                name: 'XantSpace',
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Aba',
                addressCountry: 'NG',
              },
              knowsAbout: ['Django', 'React', 'PostgreSQL', 'Next.js', 'Python', 'TypeScript', 'Web Development', 'Tech Education'],
              description: 'Full-stack developer and tech educator from Aba, Nigeria. Built Ariaria Marketplace to digitize West Africa\'s largest trading hub, trained 400+ students through XantAcademy.',
            }),
          }}
        />
        <Nav />
        {children}
      </body>
    </html>
  );
}
