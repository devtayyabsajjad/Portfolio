import type { Metadata } from 'next'
import './globals.css'

const siteUrl = 'https://www.tayyabsajjad.com'
const title = 'Tayyab Sajjad | AI Engineer & Full-Stack Developer'
const description = 'AI Engineer turning capable models into products people actually use. Published ML researcher, 4x international hackathon winner, Top 1% mentor, featured on a Times Square billboard in NYC.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Tayyab Sajjad',
    'AI Engineer',
    'Full-Stack Developer',
    'LLM Integration',
    'Conversational AI',
    'Hackathon Winner',
    'Tech Mentor',
    'Riyadh',
    'Machine Learning Research',
    'Hyperparameter Optimization',
    'Meta-Learning',
    'OpenML-CC18',
  ],
  authors: [{ name: 'Tayyab Sajjad', url: siteUrl }],
  creator: 'Tayyab Sajjad',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Tayyab Sajjad',
    title,
    description,
    images: [
      {
        url: '/img.png',
        alt: 'Tayyab Sajjad - AI Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@tayyabsajjad',
    images: ['/img.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
