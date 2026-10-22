/**
 * Root Layout — Abdullah Mehmood Portfolio
 * Provides global fonts, metadata, and HTML structure for the entire app.
 */
import './globals.css';

/* ── SEO & Open Graph Metadata ── */
export const metadata = {
  title: 'A.M. | Abdullah Mehmood — AI Engineer',
  description:
    'Portfolio of Abdullah Mehmood — AI Engineer specializing in Deep Learning, Large Language Models (LLMs), RAG pipelines, and System Security. BSCS graduate from University of Lahore.',
  keywords: [
    'Abdullah Mehmood',
    'AI Engineer',
    'Deep Learning',
    'Large Language Models',
    'LLMs',
    'RAG',
    'LangChain',
    'FastAPI',
    'Computer Vision',
    'Portfolio',
    'Python',
  ],
  authors: [{ name: 'Abdullah Mehmood' }],
  openGraph: {
    title: 'A.M. | Abdullah Mehmood — AI Engineer',
    description:
      'AI Engineer specializing in Deep Learning, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG) pipelines.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A.M. | Abdullah Mehmood',
    description: 'AI Engineer Portfolio',
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * RootLayout wraps every page in the app.
 * Applies Inter as the primary sans-serif font via CSS @import in globals.css.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect for Google Fonts performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
