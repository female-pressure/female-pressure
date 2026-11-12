import type { Metadata, Viewport } from "next"

import localFont from "next/font/local"
import { Suspense } from "react"

import GlobalFlashMessage from "@/components/GlobalFlashMessage"
import Header from "@/components/header/Header"
import SkipLink from "@/components/header/SkipLink"
import Footer from "@/components/footer/Footer"
import { getBaseUrl } from "@/lib/app"

import "@/styles/global.scss"

const gravity = localFont({
  src: [
    {
      path: "../../public/fonts/gravity-regular/Gravity-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/gravity-bold/Gravity-Bold.woff2",
      weight: "600",
      style: "bold",
    },
  ],
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
})

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    template: "%s : female:pressure",
    default: "female:pressure",
  },
  description:
    "female:pressure is a transnational database and network of women, non-binary, transgender and gender fluid people operating in electronic music and visual arts.",
  openGraph: {
    title: {
      template: "%s : female:pressure",
      default: "female:pressure",
    },
    url: `${getBaseUrl()}/`,

    siteName: "female:pressure",
    type: "website",
  },
  twitter: {
    title: {
      template: "%s : female:pressure",
      default: "female:pressure",
    },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={gravity.className}>
        <SkipLink />
        <Suspense fallback={null}>
          <Header />
          <GlobalFlashMessage />
          <main id="main" tabIndex={-1} className="main">
            {children}
          </main>
          <Footer />
        </Suspense>
      </body>
    </html>
  )
}
