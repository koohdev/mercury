import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider"
import { PrivacyProvider } from "@/context/PrivacyContext"

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

export const metadata: Metadata = {
  title: 'Elevate Clipping',
  description: 'Track your shifts and hours logged with ease.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Elevate Clipping',
  },
  icons: {
    icon: '/standard-favicon.png',
    apple: '/home-icon.png',
  },
  other: {
    'mobile-web-app-capable': 'yes',
  }
}

// Trigger Vercel rebuild
export const viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover' as const,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn("h-full", "antialiased", "font-sans", geist.variable)} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PrivacyProvider>
            {children}
          </PrivacyProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
