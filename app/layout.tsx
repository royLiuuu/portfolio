import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import QueryClientProviderWrapper from "@/components/query-client-provider"
import { siteDetails } from "@/lib/siteDetails"
import { GoogleAnalytics } from "@next/third-parties/google"
const inter = Inter({ subsets: ["latin"] })


export const metadata: Metadata = {
  metadataBase: new URL(siteDetails.siteUrl),
  title: siteDetails.metadata.title,
  description: siteDetails.metadata.description,
  keywords: [
    "Roy-Co", "Roy Liu", "Yi Liu", "Senior Software Engineer", "Java", "Spring Boot", "AWS",
    "Solution Architecture", "Distributed Systems", "Merchant Payments", "AI Engineering", "Sydney",
  ],
  authors: [{ name: "Roy Liu" }],
  generator: 'v0.dev',
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    url: siteDetails.siteUrl,
    siteName: "Roy Liu Portfolio",
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'Roy Liu Portfolio'
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    images: ['/logo.png'],
  },
  alternates: {
    canonical: siteDetails.siteUrl,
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
        <GoogleAnalytics gaId={siteDetails.googleAnalyticsId} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <QueryClientProviderWrapper>
            {children}
            <Toaster />
          </QueryClientProviderWrapper>
        </ThemeProvider>
      </body>
    </html>
  )
}
