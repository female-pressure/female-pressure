import type { Metadata, Viewport } from "next"

import { SessionProvider } from "next-auth/react"
import localFont from "next/font/local"
import { Suspense } from "react"

import GlobalFlashMessage from "@/components/GlobalFlashMessage"
import Header from "@/components/header/Header"
import Footer from "@/components/footer/Footer"

import { config } from "@fortawesome/fontawesome-svg-core"
import "@fortawesome/fontawesome-svg-core/styles.css"

import "@/styles/global.scss"

config.autoAddCss = false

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
    url: `${process.env.BASE_URL || "http://localhost:3000"}/`,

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

// MIGRATED: Wrapped SessionProvider content in Suspense for Cache Components compatibility
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <SessionProvider>
      <html lang="en">
        <body className={gravity.className}>
          <Suspense fallback={null}>
            <Header />
            <GlobalFlashMessage />
            <main className="main">{children}</main>
            <Footer />
          </Suspense>
        </body>
      </html>
    </SessionProvider>
  )
}
