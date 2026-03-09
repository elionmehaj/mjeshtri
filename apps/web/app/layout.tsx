import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'
import { AIWidget } from '@/components/ai/AIWidget'

export const metadata: Metadata = {
  title: {
    default: 'Mjeshtri — Find Expert Craftsmen Near You',
    template: '%s | Mjeshtri',
  },
  description:
    'Albania\'s #1 marketplace connecting skilled craftsmen with clients. Find plumbers, electricians, carpenters, painters and more — verified, trusted, nearby.',
  keywords: ['craftsmen', 'plumber', 'electrician', 'carpenter', 'home repair', 'Albania', 'Tirana'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mjeshtri.al',
    siteName: 'Mjeshtri',
    title: 'Mjeshtri — Find Expert Craftsmen Near You',
    description: 'Albania\'s #1 marketplace for skilled craftsmen.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mjeshtri — Find Expert Craftsmen Near You',
    description: 'Albania\'s #1 marketplace for skilled craftsmen.',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <AIWidget />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1f2937',
              color: '#f9fafb',
              borderRadius: '12px',
              fontSize: '14px',
            },
          }}
        />
      </body>
    </html>
  )
}
