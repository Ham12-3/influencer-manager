import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Influencer Manager - Find & Research Influencers',
  description: 'Discover and research influencers in your domain',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

