import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tayyab Sajjad - AI Engineer & Full-Stack Developer',
  description: 'Portfolio of Tayyab Sajjad - AI Engineer, 4x Hackathon Winner, and Tech Mentor. Featured on Times Square, NYC.',
  icons: {
    icon: '/favicon.svg',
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
