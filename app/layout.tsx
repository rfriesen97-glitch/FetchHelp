import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { AuthProvider } from '@/components/providers/auth-provider'
import { Navigation } from '@/components/ui/navigation'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FetchHelp - Get Help with Anything',
  description: 'Connect with skilled workers in your area for home repairs, tech support, moving help, and more.',
  keywords: 'services, help, workers, jobs, marketplace, home repair, tech support',
  authors: [{ name: 'FetchHelp Team' }],
  creator: 'FetchHelp',
  publisher: 'FetchHelp',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://fetchhelp.com'),
  openGraph: {
    title: 'FetchHelp - Get Help with Anything',
    description: 'Connect with skilled workers in your area for home repairs, tech support, moving help, and more.',
    url: 'https://fetchhelp.com',
    siteName: 'FetchHelp',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FetchHelp - Get Help with Anything',
    description: 'Connect with skilled workers in your area for home repairs, tech support, moving help, and more.',
    creator: '@fetchhelp',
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <Navigation />
          <main>{children}</main>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  )
}