import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import NavBar from '@/components/NavBar';
import { Box } from '@mui/material';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

// Comprehensive SEO Metadata
export const metadata: Metadata = {
  title: {
    default: 'AI Fitness Coach - Personalized Workout & Diet Plans',
    template: '%s | AI Fitness Coach',
  },
  description: 'Generate personalized workout and diet plans instantly with Gemini AI. Get smart workouts, nutrition plans, voice coaching, and AI-generated exercise visuals tailored to your fitness goals.',
  keywords: ['AI fitness', 'workout planner', 'diet plan', 'personal trainer', 'Gemini AI', 'nutrition', 'exercise', 'health'],
  authors: [{ name: 'AI Fitness Coach' }],
  creator: 'AI Fitness Coach',
  publisher: 'AI Fitness Coach',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'AI Fitness Coach',
    title: 'AI Fitness Coach - Personalized Workout & Diet Plans',
    description: 'Generate personalized workout and diet plans instantly with Gemini AI. Smart workouts, nutrition plans, and AI coaching.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AI Fitness Coach',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Fitness Coach - Personalized Workout & Diet Plans',
    description: 'Generate personalized workout and diet plans instantly with Gemini AI.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

// Viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// JSON-LD Structured Data
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Fitness Coach',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  description: 'Generate personalized workout and diet plans with AI',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '150',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={inter.className}>
        <Providers>
          <a
            href="#main-content"
            className="skip-link"
            style={{
              position: 'absolute',
              left: '-9999px',
              top: 'auto',
              width: '1px',
              height: '1px',
              overflow: 'hidden',
            }}
          >
            Skip to main content
          </a>
          <NavBar />
          <Box
            component="main"
            id="main-content"
            sx={{ minHeight: '100vh', pb: 4 }}
            role="main"
          >
            {children}
          </Box>
        </Providers>
      </body>
    </html>
  );
}
