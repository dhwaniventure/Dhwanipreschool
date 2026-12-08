import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Analytics } from "@vercel/analytics/react"
import Footer from '@/components/Footer';
import MetaPixel from '@/components/MetaPixel';
import { Toaster } from "@/components/ui/sonner"
import Navbar from './navbar/navbar';
import { SpeedInsights } from "@vercel/speed-insights/next"
const siteUrl = 'https://dhwanicambridge.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Dhwani Cambridge Montessori | Preschool Franchise Opportunities',
  description: 'Explore preschool franchise opportunities with Dhwani Cambridge Montessori, a Montessori-inspired early learning model with training and operational support.',
  keywords: [
    'Dhwani Cambridge Montessori franchise', 'Montessori preschool franchise',
    'preschool franchise opportunities in India', 'early childhood education franchise',
    'preschool business opportunity', 'Montessori teacher training', 'preschool curriculum',
    'child-centred learning', 'early learning programmes', 'Dhwani Cambridge Montessori'
  ],
  openGraph: {
    title: 'Dhwani Cambridge Montessori | Preschool Franchise Opportunities',
    description: 'Explore franchise opportunities with Dhwani Cambridge Montessori.',
    url: siteUrl,
    siteName: 'Dhwani Cambridge Montessori',
    images: [{ url: `${siteUrl}/opengraph-image.png`, alt: 'Dhwani Cambridge Montessori' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dhwani Cambridge Montessori | Preschool Franchise Opportunities',
    description: 'Explore franchise opportunities with Dhwani Cambridge Montessori.',
    images: [`${siteUrl}/twitter-image.png`],
  },
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* <script async custom-element="amp-ad" src="https://cdn.ampproject.org/v0/amp-ad-0.1.js"></script> */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin='' />
        <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <MetaPixel />
        <Navbar />

        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <main className=''>
            <Analytics />
            <SpeedInsights />
          </main>
          {children}
        </ThemeProvider>
        <Toaster />
        <Footer />
        {/* <Sessioprovider/> */}

      </body>
    </html>
  )
} 
