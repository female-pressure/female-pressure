import type { Metadata, Viewport } from "next"

import { SessionProvider } from "next-auth/react"
import "@fortawesome/fontawesome-svg-core/styles.css" // import Font Awesome CSS
import { config } from "@fortawesome/fontawesome-svg-core"

import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"

import localFont from "next/font/local"
import "@fortawesome/fontawesome-svg-core/styles.css" // import Font Awesome CSS

config.autoAddCss = false

import "./global.scss"
import "./page.css"
import "./styles/variables.module.scss"

const gravity = localFont({
  src: [
    {
      path: "./fonts/gravity-regular/Gravity-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/gravity-bold/Gravity-Bold.woff2",
      weight: "600",
      style: "bold",
    },
  ],
  display: "swap",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <SessionProvider>
      <html lang="en">
        <head>
          <meta name="apple-mobile-web-app-title" content="female:pressure" />
        </head>
        <body className={gravity.className}>
          <Header />
          <main className="main">{children}</main>
          <Footer />
        </body>
      </html>
    </SessionProvider>
  )
}
